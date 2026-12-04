using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    public enum BuyerType { FruitMarket, FarmGateTrader, OilPalmCentre, MarketYard }

    /// <summary>Dynamic prices (random walk + seasonality + supply glut + events) and
    /// the different buyers the player can sell to.</summary>
    public class MarketSystem : ISimSystem
    {
        FarmSimulation sim;
        public void Attach(FarmSimulation s) { sim = s; }

        public static string BuyerName(BuyerType b)
        {
            switch (b)
            {
                case BuyerType.FruitMarket: return "Fruit Trading Centre (commission agent)";
                case BuyerType.FarmGateTrader: return "Farm-gate trader";
                case BuyerType.OilPalmCentre: return "Oil Palm Collection Centre";
                default: return "Agricultural Market Yard";
            }
        }

        public static bool Accepts(BuyerType b, string itemId)
        {
            bool fruit = itemId.StartsWith("mosambi");
            bool ffb = itemId.StartsWith("ffb");
            switch (b)
            {
                case BuyerType.FruitMarket: return fruit || itemId == "tomato";
                case BuyerType.FarmGateTrader: return fruit || itemId == "tomato" || itemId == "chilli";
                case BuyerType.OilPalmCentre: return ffb;
                default: return !fruit && !ffb;
            }
        }

        MarketPrice Entry(string itemId)
        {
            foreach (var p in sim.State.prices) if (p.itemId == itemId) return p;
            var e = new MarketPrice { itemId = itemId };
            sim.State.prices.Add(e);
            return e;
        }

        /// <summary>Seasonal price factor: sweet lime gluts during the Mrig harvest (Dec-Jan), scarce in Apr-Jun.</summary>
        public static float Seasonal(string itemId, int month)
        {
            if (itemId.StartsWith("mosambi"))
            {
                float[] f = { 0.88f, 0.95f, 1.05f, 1.18f, 1.25f, 1.15f, 0.98f, 0.92f, 1.0f, 1.05f, 0.95f, 0.86f };
                return f[month];
            }
            if (itemId == "tomato")
            {
                float[] f = { 0.7f, 0.65f, 0.8f, 1.2f, 1.6f, 1.8f, 1.5f, 1.1f, 0.9f, 1.0f, 0.85f, 0.75f };
                return f[month];
            }
            return 1f;
        }

        /// <summary>Price per unit at a buyer (before commission/transport).</summary>
        public float Price(string itemId, BuyerType buyer)
        {
            var def = sim.Config.Item(itemId);
            if (def == null) return 0f;
            var e = Entry(itemId);
            float p = def.basePrice * e.multiplier * Seasonal(itemId, sim.Month) * (1f - e.glut);
            if (sim.Day <= e.eventUntilDay) p *= e.eventMultiplier;
            if (buyer == BuyerType.FarmGateTrader) p *= 1f - sim.Config.economy.farmGateDiscount;
            return Math.Max(0.5f, p);
        }

        public float TrendPercent(string itemId)
        {
            var e = Entry(itemId);
            return (e.multiplier - 1f) * 100f;
        }

        public struct SaleQuote { public double gross, commission, transport; public double Net { get { return gross - commission - transport; } } }

        public SaleQuote Quote(string itemId, float qty, BuyerType buyer, bool ownTransport)
        {
            var q = new SaleQuote();
            q.gross = Price(itemId, buyer) * qty;
            if (buyer == BuyerType.FruitMarket) q.commission = q.gross * sim.Config.economy.commissionAgentRate;
            if (buyer != BuyerType.FarmGateTrader && !ownTransport) q.transport = qty * sim.Config.economy.fruitTransportPerKg;
            return q;
        }

        public bool Sell(string itemId, float qty, BuyerType buyer, bool ownTransport)
        {
            if (!Accepts(buyer, itemId) || qty <= 0f) return false;
            qty = Math.Min(qty, sim.Inventory.Count(itemId));
            if (qty <= 0.01f) return false;
            var q = Quote(itemId, qty, buyer, ownTransport);
            var def = sim.Config.Item(itemId);
            sim.Inventory.Remove(itemId, qty);
            Enterprise ent = itemId.StartsWith("mosambi") ? Enterprise.Mosambi : (itemId.StartsWith("ffb") ? Enterprise.OilPalm : Enterprise.LeasedLand);
            string cat = ent == Enterprise.Mosambi ? Categories.FruitSales : Categories.CropSales;
            sim.Economy.Record(q.gross, cat, ent, "Sold " + SimMath.Kg(qty) + " " + def.name + " to " + BuyerName(buyer));
            if (q.commission > 0) sim.Economy.Record(-q.commission, Categories.Misc, ent, "Commission agent fee");
            if (q.transport > 0) sim.Economy.Record(-q.transport, Categories.Transport, ent, "Hired transport for " + SimMath.Kg(qty));
            sim.State.progress.totalSales += q.gross;
            // Large lots depress the local price for a while.
            float depth = itemId.StartsWith("ffb") ? 400000f : (itemId.StartsWith("mosambi") ? 60000f : 150000f);
            var e = Entry(itemId);
            e.glut = Math.Min(0.3f, e.glut + qty / depth);
            sim.Journal("Sold " + SimMath.Kg(qty) + " of " + def.name + " for " + SimMath.Rupees(q.Net) + " net.", 1);
            return true;
        }

        public void OnHour(int hour) { }

        public void OnDayStart()
        {
            var r = sim.State.rng;
            bool newMonth = SimCalendar.DayOfMonth(sim.Day) == 1;
            foreach (var e in sim.State.prices)
            {
                var def = sim.Config.Item(e.itemId);
                if (def == null) continue;
                if (e.itemId.StartsWith("ffb"))
                {
                    // FFB price is fixed monthly by the state (linked to CPO prices).
                    if (newMonth)
                    {
                        float old = e.multiplier;
                        e.multiplier = SimMath.Clamp(e.multiplier + r.Gaussian(0f, 0.035f), 0.8f, 1.2f);
                        if (e.itemId == "ffb") sim.Journal("FFB price for " + SimCalendar.MonthNames[sim.Month] + " fixed at " + SimMath.Rupees(Price("ffb", BuyerType.OilPalmCentre) * 1000f) + "/tonne (" + (e.multiplier >= old ? "up" : "down") + ").", 0);
                    }
                }
                else
                {
                    e.multiplier += r.Gaussian(0f, def.priceVolatility) + (1f - e.multiplier) * 0.04f;
                    e.multiplier = SimMath.Clamp(e.multiplier, 0.55f, 1.6f);
                }
                e.glut *= 0.9f;
            }
        }

        /// <summary>Applies a temporary price shock (from random events / contracts).</summary>
        public void Shock(string itemId, float multiplier, int days)
        {
            var e = Entry(itemId);
            e.eventMultiplier = multiplier;
            e.eventUntilDay = sim.Day + days;
        }
    }

    /// <summary>Hired farm workers. Workers really walk to each tree and do the work
    /// (the Unity LabourManager mirrors their x/z), consuming inputs from the store.</summary>
    public class LabourSystem : ISimSystem
    {
        static readonly string[] Names = { "Ramulu", "Lakshmi", "Yadaiah", "Mallesh", "Sailu", "Anjaiah", "Pochamma", "Narsimha", "Balraj", "Saritha", "Kistaiah", "Renuka", "Shankar", "Padma", "Srinu", "Bhagya", "Ravi", "Manemma", "Chandraiah", "Swapna" };
        public const int WorkStartHour = 8, WorkEndHour = 17, LunchHour = 13;

        FarmSimulation sim;
        public void Attach(FarmSimulation s) { sim = s; }

        public static string TaskName(WorkerTask t)
        {
            switch (t)
            {
                case WorkerTask.HarvestMosambi: return "Harvest mosambi";
                case WorkerTask.HarvestPalm: return "Harvest FFB";
                case WorkerTask.Weeding: return "Weeding basins";
                case WorkerTask.Fertilize: return "Apply fertilizer";
                case WorkerTask.Spray: return "Spray pesticide";
                default: return "Idle";
            }
        }

        /// <summary>Trees per hour for an average worker.</summary>
        float Rate(WorkerTask t, Enterprise block)
        {
            switch (t)
            {
                case WorkerTask.HarvestMosambi: return 1.6f;
                case WorkerTask.HarvestPalm: return 5f;
                case WorkerTask.Weeding: return block == Enterprise.OilPalm ? 2.5f : 4f;
                case WorkerTask.Fertilize: return 14f;
                case WorkerTask.Spray: return (block == Enterprise.OilPalm ? 9f : 11f) * (sim.State.ownedMachines.Contains("sprayer") ? 3f : 1f);
                default: return 0f;
            }
        }

        public bool IsPeakSeason { get { int m = sim.Month; return m == 6 || m == 7 || m == 10 || m == 11; } }
        public bool Shortage { get { return sim.Day <= sim.State.labourShortageUntilDay; } }

        public float CurrentWage(bool supervisor)
        {
            float w = supervisor ? sim.Config.economy.supervisorWage : sim.Config.economy.dailyWage;
            if (IsPeakSeason) w *= 1.2f;
            if (Shortage) w *= 1.3f;
            return (float)Math.Round(w / 10f) * 10f;
        }

        public int AvailableToday
        {
            get
            {
                int n = 8;
                if (IsPeakSeason) n = 4;
                if (Shortage) n = 1;
                return Math.Max(0, n - sim.State.workers.Count);
            }
        }

        public Worker Hire(WorkerTask task, Enterprise block, int days, bool supervisor, string fertilizer = "urea")
        {
            if (AvailableToday <= 0) { sim.Journal("No labourers available in the village right now" + (Shortage ? " (labour shortage)." : "."), 3); return null; }
            var st = sim.State;
            var r = st.rng;
            var w = new Worker
            {
                id = "W" + st.nextWorkerSerial++,
                name = Names[r.Range(0, Names.Length)],
                supervisor = supervisor,
                productivity = supervisor ? 1f : r.Range(0.8f, 1.2f),
                wage = CurrentWage(supervisor),
                task = supervisor ? WorkerTask.Idle : task,
                block = block,
                fertilizerItem = fertilizer,
                contractDaysLeft = Math.Max(1, days),
                presentToday = sim.Hour < 11,
                status = sim.Hour < 11 ? "Arriving" : "Starts tomorrow 8 AM"
            };
            // Workers enter the farm at the gate near the farmhouse.
            w.x = -14f; w.z = -52f;
            st.workers.Add(w);
            st.progress.workersHired++;
            sim.Journal("Hired " + w.name + (supervisor ? " as supervisor" : " for " + TaskName(task) + " (" + (block == Enterprise.OilPalm ? "oil palm" : "mosambi") + ")") + " at " + SimMath.Rupees(w.wage) + "/day for " + days + " day(s).", 1);
            sim.MarkChanged();
            return w;
        }

        public void Dismiss(Worker w)
        {
            if (w.presentToday && sim.Hour >= WorkStartHour) PayWage(w); // a started day is paid
            sim.State.workers.Remove(w);
            sim.MarkChanged();
        }

        public void Reassign(Worker w, WorkerTask task, Enterprise block)
        {
            w.task = task; w.block = block; w.cursor = 0; w.progress = 0f; w.status = "Reassigned";
            sim.MarkChanged();
        }

        void PayWage(Worker w)
        {
            Enterprise ent = w.supervisor ? Enterprise.General : w.block;
            sim.Economy.Record(-w.wage, Categories.Labour, ent, "Wage: " + w.name + " (" + (w.supervisor ? "supervisor" : TaskName(w.task)) + ")");
        }

        public void OnDayStart()
        {
            var r = sim.State.rng;
            foreach (var w in sim.State.workers)
            {
                w.presentToday = r.Chance(Shortage ? 0.75f : 0.95f);
                w.treesDoneToday = 0;
                w.status = w.presentToday ? "Arriving" : "Absent today";
                w.x = -14f; w.z = -52f;
            }
        }

        public void OnHour(int hour)
        {
            var st = sim.State;
            if (st.workers.Count == 0) return;
            if (hour >= WorkStartHour && hour < WorkEndHour && hour != LunchHour)
            {
                bool supervised = false;
                foreach (var w in st.workers) if (w.supervisor && w.presentToday) supervised = true;
                foreach (var w in st.workers)
                {
                    if (!w.presentToday || w.supervisor || w.task == WorkerTask.Idle) continue;
                    float work = Rate(w.task, w.block) * w.productivity * (supervised ? 1.2f : 1f);
                    if (sim.Weather.IsRainingAt(hour)) work *= 0.4f;
                    DoWork(w, work);
                }
            }
            if (hour == WorkEndHour - 1)
            {
                // End of the working day: wages, report, contracts.
                for (int i = st.workers.Count - 1; i >= 0; i--)
                {
                    var w = st.workers[i];
                    if (w.presentToday)
                    {
                        PayWage(w);
                        if (!w.supervisor && w.task != WorkerTask.Idle) sim.Journal(w.name + " finished the day: " + w.treesDoneToday + " trees (" + TaskName(w.task) + ").", 0);
                    }
                    w.status = "Gone home";
                    if (--w.contractDaysLeft <= 0) { sim.Journal(w.name + "'s contract ended.", 0); st.workers.RemoveAt(i); }
                }
                sim.MarkChanged();
            }
        }

        bool NeedsWork(Worker w, int index)
        {
            var st = sim.State;
            if (w.block == Enterprise.Mosambi)
            {
                var t = st.mosambi[index];
                switch (w.task)
                {
                    case WorkerTask.HarvestMosambi: return sim.Mosambi.CanHarvest(t);
                    case WorkerTask.Weeding: return t.weeds > 25f;
                    case WorkerTask.Fertilize: return sim.Day - t.lastFertilizedDay > 25 || t.lastFertilizedDay < 0;
                    case WorkerTask.Spray: return sim.Day >= t.protectedUntilDay - 5 && (t.psylla > 0f || t.canker > 0f || t.gummosis > 0f || t.stage == MosambiStage.Flowering);
                }
            }
            else
            {
                var p = st.palms[index];
                switch (w.task)
                {
                    case WorkerTask.HarvestPalm: return p.ripeBunchDays.Count > 0;
                    case WorkerTask.Weeding: return p.weeds > 25f;
                    case WorkerTask.Fertilize: return p.nitrogen < 60f || p.potassium < 60f;
                    case WorkerTask.Spray: return sim.Day >= p.protectedUntilDay - 5 && (p.beetle > 0f || p.budRot > 0f);
                }
            }
            return false;
        }

        /// <summary>Spreads one hour of work over the trees that need it, in row order.</summary>
        void DoWork(Worker w, float treesThisHour)
        {
            var st = sim.State;
            int count = w.block == Enterprise.Mosambi ? st.mosambi.Count : st.palms.Count;
            float budget = treesThisHour;
            int guard = 0;
            while (budget > 0f && guard++ < count * 2)
            {
                if (w.cursor >= count)
                {
                    sim.Journal(w.name + " completed " + TaskName(w.task) + " on the whole block.", 1);
                    w.status = "Task complete - waiting";
                    w.task = WorkerTask.Idle;
                    return;
                }
                if (!NeedsWork(w, w.cursor)) { w.cursor++; budget -= 0.04f; continue; }
                if (w.block == Enterprise.Mosambi) { w.x = st.mosambi[w.cursor].x + 1.2f; w.z = st.mosambi[w.cursor].z; }
                else { w.x = st.palms[w.cursor].x + 1.6f; w.z = st.palms[w.cursor].z; }
                float need = 1f - w.progress;
                if (budget >= need)
                {
                    budget -= need;
                    w.progress = 0f;
                    if (!Complete(w, w.cursor)) return;
                    w.treesDoneToday++;
                    w.cursor++;
                }
                else { w.progress += budget; budget = 0f; }
            }
            w.status = TaskName(w.task) + " - " + (w.block == Enterprise.Mosambi ? "orchard" : "palms") + " (" + w.cursor + "/" + count + ")";
        }

        bool Complete(Worker w, int index)
        {
            var st = sim.State;
            if (w.block == Enterprise.Mosambi)
            {
                var t = st.mosambi[index];
                switch (w.task)
                {
                    case WorkerTask.HarvestMosambi: sim.Mosambi.Harvest(t); break;
                    case WorkerTask.Weeding: sim.Mosambi.Weed(t); break;
                    case WorkerTask.Fertilize:
                        {
                            Agronomy.Dose d;
                            Agronomy.GetDose(w.fertilizerItem, false, t.ageDays, out d);
                            if (!sim.Inventory.Remove(w.fertilizerItem, d.kg)) { OutOf(w, w.fertilizerItem); return false; }
                            sim.Mosambi.ApplyDose(t, d);
                        }
                        break;
                    case WorkerTask.Spray:
                        {
                            string item = t.canker > t.psylla || t.gummosis > t.psylla ? "fungicide" : "insecticide";
                            float q = item == "insecticide" ? MosambiSystem.InsecticidePerTree : MosambiSystem.FungicidePerTree;
                            if (!sim.Inventory.Remove(item, q)) { OutOf(w, item); return false; }
                            sim.Mosambi.ApplySpray(t, item);
                        }
                        break;
                }
            }
            else
            {
                var p = st.palms[index];
                switch (w.task)
                {
                    case WorkerTask.HarvestPalm: sim.Palms.Harvest(p); break;
                    case WorkerTask.Weeding: sim.Palms.Weed(p); break;
                    case WorkerTask.Fertilize:
                        {
                            string item = p.potassium < p.nitrogen ? "mop" : w.fertilizerItem;
                            Agronomy.Dose d;
                            Agronomy.GetDose(item, true, p.ageDays, out d);
                            if (!sim.Inventory.Remove(item, d.kg)) { OutOf(w, item); return false; }
                            sim.Palms.ApplyDose(p, d);
                        }
                        break;
                    case WorkerTask.Spray:
                        {
                            string item = p.budRot > p.beetle ? "fungicide" : "insecticide";
                            float q = item == "insecticide" ? OilPalmSystem.InsecticidePerPalm : OilPalmSystem.FungicidePerPalm;
                            if (!sim.Inventory.Remove(item, q)) { OutOf(w, item); return false; }
                            sim.Palms.ApplySpray(p, item);
                        }
                        break;
                }
            }
            return true;
        }

        void OutOf(Worker w, string item)
        {
            string name = sim.Config.Item(item).name;
            if (!w.status.StartsWith("Out of")) sim.Journal(w.name + " ran out of " + name + ". Buy more at the fertilizer shop.", 3);
            w.status = "Out of " + name;
        }
    }
}
