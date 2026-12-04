using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    /// <summary>Per-tree mosambi (sweet lime) simulation including the bahar (flowering
    /// induction) cycle used by Telangana growers: withhold water for ~3-6 weeks, then
    /// irrigate inside a flowering window (Ambe: Jan-Feb, Mrig: Jun-Jul, Hasta: Sep-Oct).</summary>
    public class MosambiSystem : ISimSystem
    {
        public const int FloweringDays = 20;
        public const int FruitSetDays = 30;
        public const int DaysToMaturity = 220;
        public const int HarvestWindowDays = 40;
        public const int EarliestHarvest = 200;
        public const SoilType Soil = SoilType.Red;

        FarmSimulation sim;
        public void Attach(FarmSimulation s) { sim = s; }
        List<MosambiTree> Trees { get { return sim.State.mosambi; } }

        public static int MaxFruits(int ageDays)
        {
            float y = Agronomy.AgeYears(ageDays);
            return (int)(800f * SimMath.Clamp01((y - 2.5f) / 3.5f));
        }

        public static float PotentialWeight(int daysSinceFlowering)
        {
            return 240f / (1f + (float)Math.Exp(-(daysSinceFlowering - 110f) / 30f));
        }

        /// <summary>Returns the bahar name if the given day-of-year is inside a flowering window.</summary>
        public static string BaharWindow(int dayOfYear)
        {
            if (dayOfYear <= 59) return "Ambe";
            if (dayOfYear >= 151 && dayOfYear <= 212) return "Mrig";
            if (dayOfYear >= 257 && dayOfYear <= 304) return "Hasta";
            return null;
        }

        public float Capacity(MosambiTree t) { return Agronomy.RootZoneCapacity(sim.Config.mosambi, t.ageDays, Soil); }
        public float Canopy(MosambiTree t) { return Agronomy.CanopyArea(sim.Config.mosambi, t.ageDays); }

        public static float WaterStressFactor(float moisture)
        {
            if (moisture > 1.02f) return 0.8f; // waterlogged roots
            return moisture >= 0.5f ? 1f : moisture / 0.5f;
        }

        public bool HasFruit(MosambiTree t) { return t.fruitCount > 0 && t.stage >= MosambiStage.FruitSet && t.stage <= MosambiStage.Mature; }

        public bool CanHarvest(MosambiTree t)
        {
            return t.fruitCount > 0 && (t.stage == MosambiStage.Mature || (t.stage == MosambiStage.Developing && t.daysSinceFlowering >= EarliestHarvest));
        }

        public float ExpectedYieldKg(MosambiTree t)
        {
            if (HasFruit(t))
            {
                float projected = t.fruitWeightG;
                if (t.daysSinceFlowering < DaysToMaturity)
                    projected += (PotentialWeight(DaysToMaturity) - PotentialWeight(t.daysSinceFlowering)) * 0.8f;
                return t.fruitCount * projected / 1000f;
            }
            return MaxFruits(t.ageDays) * 0.6f * (t.health / 100f) * 0.21f;
        }

        public string StageLabel(MosambiTree t)
        {
            switch (t.stage)
            {
                case MosambiStage.Resting: return t.restDays >= 21 ? "Rested - ready to flower" : (t.restDays > 0 ? "Resting (bahar stress " + t.restDays + " d)" : "Vegetative");
                case MosambiStage.Flowering: return "Flowering";
                case MosambiStage.FruitSet: return "Fruit set";
                case MosambiStage.Developing: return "Fruit developing";
                case MosambiStage.Mature: return t.stageDays > HarvestWindowDays ? "Over-mature - harvest now!" : "Mature - ready to harvest";
                default: return "Post-harvest rest";
            }
        }

        public void OnHour(int hour)
        {
            float et0 = sim.Weather.Et0Today();
            float rain = sim.Weather.RainThisHour(hour);
            float kc = sim.Config.mosambi.cropCoefficient;
            foreach (var t in Trees)
                t.moisture = Agronomy.HourlyWaterBalance(t.moisture, Capacity(t), Canopy(t), kc, et0, hour, rain, Soil);
        }

        public void AddWater(MosambiTree t, float litres)
        {
            t.moisture = Math.Min(1.3f, t.moisture + litres / Capacity(t));
            t.waterReceivedToday += litres;
            t.lastIrrigatedDay = sim.Day;
        }

        public void OnDayStart()
        {
            var st = sim.State;
            var spec = sim.Config.mosambi;
            var weather = sim.Weather.Today;
            var r = st.rng;
            int doy = SimCalendar.DayOfYear(st.Day);
            Season season = SimCalendar.SeasonOf(SimCalendar.Month(st.Day));
            string window = BaharWindow(doy);
            float pressure = 0f;
            foreach (var t in Trees) pressure += t.psylla;
            pressure /= Math.Max(1, Trees.Count);
            int newlyFlowering = 0, matured = 0;

            foreach (var t in Trees)
            {
                t.ageDays++;
                t.stageDays++;
                if (t.stage >= MosambiStage.Flowering && t.stage <= MosambiStage.Mature) t.daysSinceFlowering++;
                float ws = WaterStressFactor(t.moisture);
                float nf = Agronomy.NutrientFactor(t.nitrogen, t.phosphorus, t.potassium, t.micro);
                bool carrying = HasFruit(t) || t.stage == MosambiStage.Flowering;

                // ---------- bahar stress & flowering induction ----------
                if (t.stage == MosambiStage.Resting || t.stage == MosambiStage.PostHarvest)
                {
                    if (t.moisture < 0.3f) t.restDays++;
                    else if (t.moisture > 0.55f)
                    {
                        bool induced = t.restDays >= 21 && window != null;
                        if (induced)
                        {
                            t.stage = MosambiStage.Flowering;
                            t.stageDays = 0;
                            t.daysSinceFlowering = 0;
                            t.baharLabel = window + " " + SimCalendar.Year(st.Day);
                            t.flowerIntensity = SimMath.Clamp((t.restDays - 5) / 25f, 0.35f, 1f) * (0.5f + 0.5f * t.health / 100f) * (0.6f + 0.4f * nf);
                            t.fruitQuality = 1f;
                            newlyFlowering++;
                        }
                        // A passing shower or one irrigation sets the rest back; sustained watering ends it.
                        t.restDays = induced ? 0 : Math.Max(0, t.restDays - 5);
                        if (t.stage == MosambiStage.PostHarvest && t.restDays == 0) t.stage = MosambiStage.Resting;
                    }
                }

                // ---------- crop phenology ----------
                switch (t.stage)
                {
                    case MosambiStage.Flowering:
                        if (weather.tMax > 38f) t.flowerIntensity *= 0.985f;
                        t.flowerIntensity *= 0.99f + 0.01f * ws;
                        if (t.stageDays >= FloweringDays)
                        {
                            float setRate = 0.35f + 0.4f * t.health / 100f + 0.15f * SimMath.Clamp01(t.micro / 60f) - (1f - ws) * 0.25f;
                            t.fruitCount = (int)(MaxFruits(t.ageDays) * t.flowerIntensity * SimMath.Clamp(setRate, 0.1f, 0.95f));
                            t.fruitWeightG = 2f;
                            t.stage = MosambiStage.FruitSet; t.stageDays = 0;
                        }
                        break;
                    case MosambiStage.FruitSet:
                    case MosambiStage.Developing:
                        {
                            float eff = ws * (float)Math.Sqrt(nf) * (float)Math.Pow(t.health / 100f, 0.3);
                            float dw = PotentialWeight(t.daysSinceFlowering) - PotentialWeight(t.daysSinceFlowering - 1);
                            t.fruitWeightG += dw * (0.4f + 0.6f * eff);
                            float drop = (t.stage == MosambiStage.FruitSet ? 0.003f : 0.0005f) + 0.015f * (1f - ws) + t.gummosis * 0.0002f;
                            if (weather.storm) drop += 0.03f;
                            float expectedDrop = t.fruitCount * drop;
                            int dropped = (int)expectedDrop;
                            if (r.Chance(expectedDrop - dropped)) dropped++;
                            t.fruitCount = Math.Max(0, t.fruitCount - dropped);
                            if (t.stage == MosambiStage.FruitSet && t.stageDays >= FruitSetDays) { t.stage = MosambiStage.Developing; t.stageDays = 0; }
                            if (t.stage == MosambiStage.Developing && t.daysSinceFlowering >= DaysToMaturity) { t.stage = MosambiStage.Mature; t.stageDays = 0; matured++; }
                            if (t.fruitCount == 0 && t.stage != MosambiStage.Flowering) { t.stage = MosambiStage.Resting; t.stageDays = 0; }
                        }
                        break;
                    case MosambiStage.Mature:
                        if (t.stageDays > HarvestWindowDays)
                        {
                            t.fruitCount = Math.Max(0, t.fruitCount - Math.Max(1, (int)(t.fruitCount * 0.025f)));
                            t.fruitQuality = Math.Max(0.2f, t.fruitQuality - 0.012f);
                            if (t.fruitCount == 0) { t.stage = MosambiStage.Resting; t.stageDays = 0; }
                        }
                        if (weather.storm) t.fruitCount = Math.Max(0, t.fruitCount - (int)(t.fruitCount * 0.05f));
                        break;
                }

                // ---------- fruit quality ----------
                if (HasFruit(t))
                {
                    t.fruitQuality -= t.psylla * 0.00004f + t.canker * 0.00008f;
                    if (weather.heatwave) t.fruitQuality -= 0.006f;
                    t.fruitQuality = SimMath.Clamp(t.fruitQuality, 0.15f, 1f);
                }

                // ---------- nutrients & weeds ----------
                float load = carrying ? 1.3f : 0.8f;
                float competition = 1f + t.weeds / 150f;
                t.nitrogen = Math.Max(0f, t.nitrogen - spec.nitrogenUsePerDay * load * competition);
                t.phosphorus = Math.Max(0f, t.phosphorus - spec.phosphorusUsePerDay * load);
                t.potassium = Math.Max(0f, t.potassium - spec.potassiumUsePerDay * load * (t.stage == MosambiStage.Developing ? 1.4f : 1f));
                t.micro = Math.Max(0f, t.micro - spec.microUsePerDay);
                float weedGrowth = season == Season.Monsoon ? 1.1f : (season == Season.PostMonsoon ? 0.6f : (season == Season.Winter ? 0.25f : 0.15f));
                t.weeds = Math.Min(100f, t.weeds + weedGrowth * (t.moisture > 0.4f ? 1.2f : 0.6f));

                // ---------- pests & diseases ----------
                bool protectedNow = st.Day < t.protectedUntilDay;
                if (t.psylla > 0f) t.psylla = Math.Min(100f, t.psylla + (protectedNow ? -3f : t.psylla * 0.05f + 0.4f));
                else if (!protectedNow)
                {
                    float p = 0.0015f + (t.stage == MosambiStage.Flowering ? 0.012f : 0f) + (season == Season.Monsoon ? 0.004f : 0f) + pressure / 4000f;
                    if (r.Chance(p)) t.psylla = r.Range(3f, 10f);
                }
                if (t.psylla < 0f) t.psylla = 0f;

                if (t.moisture > 1.02f) t.wetDays++; else t.wetDays = 0;
                if (t.wetDays > 2) t.gummosis = Math.Min(100f, t.gummosis + 1.5f * spec.waterloggingSensitivity);
                else if (t.gummosis > 8f && !protectedNow) t.gummosis = Math.Min(100f, t.gummosis + 0.25f);
                if (weather.rainMm > 2f && !protectedNow && r.Chance(season == Season.Monsoon ? 0.006f : 0.002f)) t.canker = Math.Max(t.canker, r.Range(4f, 12f));
                if (t.canker > 0f) t.canker = Math.Min(100f, t.canker + (protectedNow ? -2f : (weather.rainMm > 0f ? 0.6f : 0.12f)));
                if (t.canker < 0f) t.canker = 0f;
                if (protectedNow && t.gummosis > 0f) t.gummosis = Math.Max(0f, t.gummosis - 1.5f);

                // ---------- health ----------
                bool dormant = !carrying;
                float wsHealth = dormant ? Math.Max(ws, 0.75f) : ws;
                float target = 100f * (0.55f + 0.45f * wsHealth) * (0.6f + 0.4f * nf) * (1f - t.psylla / 250f) * (1f - (t.gummosis + t.canker) / 200f) * (1f - t.weeds / 600f);
                t.health = SimMath.MoveTowards(t.health, target, target > t.health ? 1.2f : 2f);
                if (t.moisture < 0.12f)
                {
                    t.dryDamageDays++;
                    float dmg = (dormant ? 0.25f : 1.5f) * (1f - spec.droughtTolerance) * (t.dryDamageDays > 30 ? 3f : 1f);
                    if (weather.heatwave) dmg *= 2f;
                    t.health -= dmg;
                }
                else t.dryDamageDays = 0;
                t.health = SimMath.Clamp(t.health, 5f, 100f);
                t.waterReceivedToday = 0f;
            }

            if (newlyFlowering > 0) sim.Journal(newlyFlowering + " mosambi trees burst into flower (bahar induced). Spray against psylla during the new flush.", 1);
            if (matured > 0) sim.Journal(matured + " mosambi trees reached harvest maturity.", 1);
        }

        // ================= player / worker actions =================

        public struct HarvestResult { public float kgA, kgB, kgC; public int fruits; public float Total { get { return kgA + kgB + kgC; } } }

        public HarvestResult Harvest(MosambiTree t)
        {
            var res = new HarvestResult();
            if (!CanHarvest(t)) return res;
            float weight = t.fruitWeightG * (t.stage == MosambiStage.Mature ? 1f : 0.93f);
            float total = t.fruitCount * weight / 1000f;
            float aShare = SimMath.Clamp01((weight - 160f) / 80f) * SimMath.Clamp01((t.fruitQuality - 0.55f) / 0.4f);
            float cShare = SimMath.Clamp01((175f - weight) / 70f) + (1f - t.fruitQuality) * 0.35f;
            cShare = SimMath.Clamp(cShare, 0f, 1f - aShare);
            float bShare = 1f - aShare - cShare;
            res.fruits = t.fruitCount;
            res.kgA = total * aShare; res.kgB = total * bShare; res.kgC = total * cShare;
            sim.Inventory.Add("mosambi_a", res.kgA);
            sim.Inventory.Add("mosambi_b", res.kgB);
            sim.Inventory.Add("mosambi_c", res.kgC);
            t.history.Add(new HarvestRecord { season = t.baharLabel, kg = total, gradeAShare = aShare, day = sim.Day });
            if (t.history.Count > 20) t.history.RemoveAt(0);
            t.seasonKg = total;
            t.lifetimeKg += total;
            t.fruitCount = 0;
            t.fruitWeightG = 0;
            t.stage = MosambiStage.PostHarvest;
            t.stageDays = 0;
            t.restDays = 0;
            sim.State.progress.mosambiKgHarvested += total;
            sim.MarkChanged();
            return res;
        }

        public void Water(MosambiTree t, float litres) { AddWater(t, litres); sim.MarkChanged(); }

        public string Fertilize(MosambiTree t, string itemId)
        {
            Agronomy.Dose d;
            if (!Agronomy.GetDose(itemId, false, t.ageDays, out d)) return "Not a fertilizer.";
            if (!sim.Inventory.Remove(itemId, d.kg)) return "Not enough " + sim.Config.Item(itemId).name + " in store (need " + d.label + ").";
            ApplyDose(t, d);
            return "Applied " + d.label + " " + sim.Config.Item(itemId).name + " to " + t.id + ".";
        }

        public void ApplyDose(MosambiTree t, Agronomy.Dose d)
        {
            float uptake = t.moisture > 0.25f ? 1f : 0.6f; // fertilizer on dry soil is partly wasted
            t.nitrogen = Math.Min(100f, t.nitrogen + d.n * uptake);
            t.phosphorus = Math.Min(100f, t.phosphorus + d.p * uptake);
            t.potassium = Math.Min(100f, t.potassium + d.k * uptake);
            t.micro = Math.Min(100f, t.micro + d.micro * uptake);
            t.lastFertilizedDay = sim.Day;
            sim.MarkChanged();
        }

        public const float InsecticidePerTree = 0.015f, FungicidePerTree = 0.03f;

        public string Spray(MosambiTree t, string itemId)
        {
            float qty = itemId == "insecticide" ? InsecticidePerTree : FungicidePerTree;
            if (!sim.Inventory.Remove(itemId, qty)) return "No " + sim.Config.Item(itemId).name + " in store.";
            ApplySpray(t, itemId);
            return "Sprayed " + t.id + " with " + sim.Config.Item(itemId).name + ".";
        }

        public void ApplySpray(MosambiTree t, string itemId)
        {
            if (itemId == "insecticide") { t.psylla *= 0.1f; }
            else { t.canker *= 0.3f; t.gummosis *= 0.4f; }
            t.protectedUntilDay = Math.Max(t.protectedUntilDay, sim.Day + 21);
            sim.MarkChanged();
        }

        public void Weed(MosambiTree t) { t.weeds = 0f; sim.MarkChanged(); }

        public MosambiTree FindById(string id)
        {
            foreach (var t in Trees) if (t.id == id) return t;
            return null;
        }

        public void Summary(out float avgHealth, out float avgMoisture, out int mature, out int flowering, out float expectedKg)
        {
            avgHealth = avgMoisture = expectedKg = 0; mature = flowering = 0;
            foreach (var t in Trees)
            {
                avgHealth += t.health; avgMoisture += t.moisture; expectedKg += HasFruit(t) ? ExpectedYieldKg(t) : 0f;
                if (CanHarvest(t)) mature++;
                if (t.stage == MosambiStage.Flowering) flowering++;
            }
            int n = Math.Max(1, Trees.Count);
            avgHealth /= n; avgMoisture /= n;
        }
    }
}
