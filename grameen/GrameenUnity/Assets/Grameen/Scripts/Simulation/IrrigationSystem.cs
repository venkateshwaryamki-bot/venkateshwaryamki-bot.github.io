using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    /// <summary>Borewells, pumps, canal, power supply and drip zones. Each elapsed hour
    /// every running pump delivers min(pump capacity, borewell yield) litres per minute,
    /// shared between the open valves it feeds, straight into each tree's root zone.</summary>
    public class IrrigationSystem : ISimSystem
    {
        public const string Canal = "canal";
        public const float CanalFlowLpm = 600f;
        public const float DripEfficiency = 0.9f;
        public const float FloodEfficiency = 0.65f;

        FarmSimulation sim;
        bool deadHeadWarned;
        public void Attach(FarmSimulation s) { sim = s; }

        public PumpState Pump(string borewellId)
        {
            foreach (var p in sim.State.pumps) if (p.borewellId == borewellId) return p;
            return null;
        }

        public BorewellSpec Spec(string borewellId)
        {
            foreach (var b in sim.Config.borewells) if (b.id == borewellId) return b;
            return null;
        }

        public IrrigationZone Zone(string id)
        {
            foreach (var z in sim.State.zones) if (z.id == id) return z;
            return null;
        }

        public bool IsScheduledNow(PumpState p, int hour)
        {
            if (!p.scheduleEnabled) return false;
            if (p.scheduleStartHour <= p.scheduleEndHour) return hour >= p.scheduleStartHour && hour < p.scheduleEndHour;
            return hour >= p.scheduleStartHour || hour < p.scheduleEndHour;
        }

        public bool IsRunning(PumpState p, int hour)
        {
            return sim.State.powerOn && !p.broken && (p.on || IsScheduledNow(p, hour));
        }

        /// <summary>Wants to run (switched on or on timer) - may still be stopped by power/breakdown.</summary>
        public bool IsDemanded(PumpState p, int hour) { return p.on || IsScheduledNow(p, hour); }

        public float YieldLpm(PumpState p)
        {
            var spec = Spec(p.borewellId);
            if (spec == null) return 0f;
            float y = spec.monthlyYieldLpm[sim.Month] * p.yieldFactor;
            return Math.Min(spec.pumpCapacityLpm, y);
        }

        /// <summary>Canal water runs Aug-Nov continuously (Kharif) and on alternate weeks Dec-Mar (Rabi warabandi).</summary>
        public bool CanalScheduled(int day)
        {
            int m = SimCalendar.Month(day);
            if (m >= 7 && m <= 10) return true;
            if (m == 11 || m <= 2) return (day / 7) % 2 == 0;
            return false;
        }

        public void OnHour(int hour)
        {
            var st = sim.State;
            var r = st.rng;

            // Power supply: random outages, more frequent in summer.
            if (!st.powerOn)
            {
                if (st.powerRestoreMinute >= 0 && st.totalMinutes >= st.powerRestoreMinute) { st.powerOn = true; st.powerRestoreMinute = -1; sim.Journal("Three-phase power restored.", 0); }
            }
            else if (r.Chance(SimCalendar.SeasonOf(sim.Month) == Season.Summer ? 0.008f : 0.003f))
            {
                st.powerOn = false;
                st.powerRestoreMinute = (int)Math.Min(int.MaxValue, st.totalMinutes + r.Range(60, 300));
                sim.Journal("Power cut on the agricultural feeder. Pumps have stopped.", 2);
            }

            // Borewell pumps.
            foreach (var p in st.pumps)
            {
                if (!IsRunning(p, hour)) continue;
                var spec = Spec(p.borewellId);
                float litres = YieldLpm(p) * 60f;
                p.kwhToday += spec.pumpKw;
                p.kwhTotal += spec.pumpKw;
                p.runHoursTotal += 1f;
                p.condition = Math.Max(0f, p.condition - 0.025f);
                if (!Deliver(p.borewellId, litres))
                {
                    // Running against closed valves overheats the motor.
                    p.condition = Math.Max(0f, p.condition - 0.6f);
                    if (!deadHeadWarned) { sim.Journal(spec.name + " is running with every valve closed - the motor is overheating!", 3); deadHeadWarned = true; }
                }
                else p.litresToday += litres;
                float breakChance = 0.0005f + (100f - p.condition) / 100f * 0.004f;
                if (r.Chance(breakChance))
                {
                    p.broken = true;
                    p.on = false;
                    sim.Journal(spec.name + " motor has failed! Repair it at the pump house or call the mechanic.", 3);
                    sim.MarkChanged();
                }
            }

            // Gravity canal water.
            if (st.canalFlowing) Deliver(Canal, CanalFlowLpm * 60f);
        }

        /// <summary>Distributes litres from a source across its open zones. Returns false if nothing was open.</summary>
        bool Deliver(string sourceId, float litres)
        {
            var st = sim.State;
            int openTargets = 0;
            foreach (var z in st.zones) if (z.valveOpen && z.sourceId == sourceId) openTargets += ZoneTargetCount(z);
            if (openTargets == 0) return false;
            float share = litres / openTargets;
            for (int zi = 0; zi < st.zones.Count; zi++)
            {
                var z = st.zones[zi];
                if (!z.valveOpen || z.sourceId != sourceId) continue;
                if (z.enterprise == Enterprise.Mosambi)
                {
                    foreach (var t in st.mosambi) if (t.zone == zi) sim.Mosambi.AddWater(t, share * DripEfficiency);
                }
                else if (z.enterprise == Enterprise.OilPalm)
                {
                    foreach (var p in st.palms) if (p.zone == zi) sim.Palms.AddWater(p, share * DripEfficiency);
                }
                else if (z.enterprise == Enterprise.LeasedLand)
                {
                    foreach (var plot in st.plots) if (plot.canalGateOpen) sim.Fields.AddWater(plot, share * FloodEfficiency);
                }
            }
            return true;
        }

        int ZoneTargetCount(IrrigationZone z)
        {
            int zi = sim.State.zones.IndexOf(z), n = 0;
            if (z.enterprise == Enterprise.Mosambi) { foreach (var t in sim.State.mosambi) if (t.zone == zi) n++; }
            else if (z.enterprise == Enterprise.OilPalm) { foreach (var p in sim.State.palms) if (p.zone == zi) n++; }
            else foreach (var plot in sim.State.plots) if (plot.canalGateOpen) n++;
            return n;
        }

        public void OnDayStart()
        {
            var st = sim.State;
            deadHeadWarned = false;
            bool wasFlowing = st.canalFlowing;
            st.canalFlowing = CanalScheduled(st.Day);
            if (st.canalFlowing != wasFlowing) sim.Journal(st.canalFlowing ? "Canal water released - open the field gates to irrigate the leased land." : "Canal closed for this turn. Switch to borewell/open well water.", 0);
            float tariff = sim.Config.economy.electricityTariffPerKwh;
            for (int i = 0; i < st.pumps.Count; i++)
            {
                var p = st.pumps[i];
                if (tariff > 0f && p.kwhToday > 0f)
                {
                    Enterprise e = p.borewellId == "bw_palm" ? Enterprise.OilPalm : (p.borewellId == "bw_mosambi" ? Enterprise.Mosambi : Enterprise.LeasedLand);
                    sim.Economy.Record(-p.kwhToday * tariff, Categories.Electricity, e, Spec(p.borewellId).name + " " + p.kwhToday.ToString("0") + " kWh");
                }
                p.kwhToday = 0f;
                p.litresToday = 0f;
                if (p.yieldRecoveryDay >= 0 && st.Day >= p.yieldRecoveryDay)
                {
                    p.yieldFactor = 1f; p.yieldRecoveryDay = -1;
                    sim.Journal(Spec(p.borewellId).name + " yield has recovered.", 1);
                }
            }
        }

        // ---------- player actions ----------

        public void SetPump(string borewellId, bool on)
        {
            var p = Pump(borewellId);
            if (p == null) return;
            if (on && p.broken) { sim.Journal("The motor is burnt out - repair it first.", 3); return; }
            p.on = on;
            sim.MarkChanged();
        }

        public void ToggleValve(string zoneId)
        {
            var z = Zone(zoneId);
            if (z == null) return;
            z.valveOpen = !z.valveOpen;
            sim.MarkChanged();
        }

        /// <summary>The mosambi orchard can draw either from its borewell or (when released) the canal.</summary>
        public void ToggleSource(string zoneId)
        {
            var z = Zone(zoneId);
            if (z == null || z.enterprise != Enterprise.Mosambi) return;
            z.sourceId = z.sourceId == Canal ? "bw_mosambi" : Canal;
            sim.Journal(z.name + " now draws from " + (z.sourceId == Canal ? "the canal" : "the borewell") + ".", 0);
            sim.MarkChanged();
        }

        public bool Repair(string borewellId)
        {
            var p = Pump(borewellId);
            if (p == null || (!p.broken && p.condition > 95f)) return false;
            Enterprise e = borewellId == "bw_palm" ? Enterprise.OilPalm : (borewellId == "bw_mosambi" ? Enterprise.Mosambi : Enterprise.LeasedLand);
            double cost = p.broken ? sim.Config.economy.pumpRepairCost : sim.Config.economy.pumpRepairCost * 0.35 * (100f - p.condition) / 100f + 500;
            if (!sim.Economy.TrySpend(cost, Categories.Repairs, e, (p.broken ? "Motor rewinding: " : "Pump service: ") + Spec(borewellId).name)) return false;
            p.broken = false;
            p.condition = 100f;
            sim.Journal(Spec(borewellId).name + " repaired for " + SimMath.Rupees(cost) + ".", 1);
            sim.MarkChanged();
            return true;
        }

        public bool FlushBorewell(string borewellId)
        {
            var p = Pump(borewellId);
            if (p == null || p.yieldFactor >= 0.99f) return false;
            if (!sim.Economy.TrySpend(15000, Categories.Irrigation, Enterprise.General, "Borewell flushing (compressor) - " + Spec(borewellId).name)) return false;
            p.yieldFactor = Math.Min(1f, p.yieldFactor + 0.35f);
            if (p.yieldFactor >= 0.99f) p.yieldRecoveryDay = -1;
            sim.Journal("Borewell flushed. Yield improved to " + (p.yieldFactor * 100f).ToString("0") + "%.", 1);
            sim.MarkChanged();
            return true;
        }

        /// <summary>Litres needed per day to fully meet a zone's demand right now.</summary>
        public float ZoneDemandLitres(IrrigationZone z)
        {
            int zi = sim.State.zones.IndexOf(z);
            float et0 = sim.Weather.Et0Today(), total = 0f;
            if (z.enterprise == Enterprise.Mosambi)
            { foreach (var t in sim.State.mosambi) if (t.zone == zi) total += et0 * sim.Config.mosambi.cropCoefficient * sim.Mosambi.Canopy(t); }
            else if (z.enterprise == Enterprise.OilPalm)
            { foreach (var p in sim.State.palms) if (p.zone == zi) total += et0 * sim.Config.oilPalm.cropCoefficient * sim.Palms.Canopy(p); }
            return total / DripEfficiency;
        }
    }
}
