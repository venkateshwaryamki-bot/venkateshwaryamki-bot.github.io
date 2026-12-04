using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    /// <summary>Per-palm oil palm simulation. Each palm opens a new leaf/inflorescence
    /// roughly every two weeks; the share that becomes female bunches depends on water
    /// stress over the previous months (a realistic delayed effect). Bunches ripen ~150
    /// days after anthesis and must be cut within about a week for full oil content.</summary>
    public class OilPalmSystem : ISimSystem
    {
        public const int DaysToRipe = 150;
        public const int OptimalRipeDays = 7;
        public const int RotDays = 20;
        public const int LeafIntervalDays = 14;
        public const SoilType Soil = SoilType.Black;

        FarmSimulation sim;
        public void Attach(FarmSimulation s) { sim = s; }
        List<OilPalm> Palms { get { return sim.State.palms; } }

        public static float BunchWeightKg(int ageDays)
        {
            float y = Agronomy.AgeYears(ageDays);
            return SimMath.Clamp(3f + (y - 2.5f) * 3.8f, 2.5f, 24f);
        }

        public float Capacity(OilPalm p) { return Agronomy.RootZoneCapacity(sim.Config.oilPalm, p.ageDays, Soil); }
        public float Canopy(OilPalm p) { return Agronomy.CanopyArea(sim.Config.oilPalm, p.ageDays); }

        public static float WaterStressFactor(float moisture)
        {
            if (moisture > 1.1f) return 0.9f;
            return moisture >= 0.55f ? 1f : moisture / 0.55f;
        }

        public float CurrentBunchWeight(OilPalm p)
        {
            return p.nextBunchWeightKg * (0.6f + 0.4f * p.health / 100f);
        }

        public float ExpectedAnnualKg(OilPalm p)
        {
            float femaleRatio = 0.5f * (1f - 0.5f * p.stress90);
            return 365f / LeafIntervalDays * femaleRatio * BunchWeightKg(p.ageDays) * (0.6f + 0.4f * p.health / 100f);
        }

        public void OnHour(int hour)
        {
            float et0 = sim.Weather.Et0Today();
            float rain = sim.Weather.RainThisHour(hour);
            float kc = sim.Config.oilPalm.cropCoefficient;
            foreach (var p in Palms)
                p.moisture = Agronomy.HourlyWaterBalance(p.moisture, Capacity(p), Canopy(p), kc, et0, hour, rain, Soil);
        }

        public void AddWater(OilPalm p, float litres)
        {
            p.moisture = Math.Min(1.3f, p.moisture + litres / Capacity(p));
            p.waterReceivedToday += litres;
            p.lastIrrigatedDay = sim.Day;
        }

        public void OnDayStart()
        {
            var st = sim.State;
            var spec = sim.Config.oilPalm;
            var w = sim.Weather.Today;
            var r = st.rng;
            Season season = SimCalendar.SeasonOf(SimCalendar.Month(st.Day));
            bool newYear = SimCalendar.DayOfYear(st.Day) == 0;
            int rotted = 0, ripened = 0;

            foreach (var p in Palms)
            {
                p.ageDays++;
                float ws = WaterStressFactor(p.moisture);
                float nf = Agronomy.NutrientFactor(p.nitrogen, p.phosphorus, p.potassium, p.micro);
                p.stress90 += ((1f - ws) - p.stress90) / 90f;

                // New leaf + inflorescence.
                if (--p.daysToNextInflorescence <= 0)
                {
                    p.daysToNextInflorescence = LeafIntervalDays + r.Range(-2, 3);
                    float female = 0.5f * (1f - 0.5f * p.stress90) * (0.7f + 0.3f * p.health / 100f);
                    if (r.Chance(female)) p.bunchAges.Add(0);
                }

                // Bunch development; young bunches abort under severe stress.
                for (int i = p.bunchAges.Count - 1; i >= 0; i--)
                {
                    p.bunchAges[i]++;
                    if (p.bunchAges[i] < 60 && ws < 0.4f && r.Chance(0.012f)) { p.bunchAges.RemoveAt(i); p.bunchesLost++; continue; }
                    if (p.bunchAges[i] >= DaysToRipe)
                    {
                        p.bunchAges.RemoveAt(i);
                        p.ripeBunchDays.Add(0);
                        ripened++;
                    }
                }
                for (int i = p.ripeBunchDays.Count - 1; i >= 0; i--)
                {
                    p.ripeBunchDays[i]++;
                    if (p.ripeBunchDays[i] > RotDays) { p.ripeBunchDays.RemoveAt(i); p.bunchesLost++; rotted++; }
                }
                p.nextBunchWeightKg = SimMath.Lerp(p.nextBunchWeightKg, BunchWeightKg(p.ageDays) * (0.75f + 0.25f * nf), 0.02f);

                // Nutrients & weeds.
                p.nitrogen = Math.Max(0f, p.nitrogen - spec.nitrogenUsePerDay * (1f + p.weeds / 150f));
                p.phosphorus = Math.Max(0f, p.phosphorus - spec.phosphorusUsePerDay);
                p.potassium = Math.Max(0f, p.potassium - spec.potassiumUsePerDay);
                p.micro = Math.Max(0f, p.micro - spec.microUsePerDay);
                float weedGrowth = season == Season.Monsoon ? 1.2f : (season == Season.PostMonsoon ? 0.7f : 0.3f);
                p.weeds = Math.Min(100f, p.weeds + weedGrowth * (p.moisture > 0.4f ? 1.2f : 0.6f));

                // Pests & disease.
                bool protectedNow = st.Day < p.protectedUntilDay;
                if (p.beetle > 0f) p.beetle = Math.Min(100f, p.beetle + (protectedNow ? -3f : 0.5f));
                else if (!protectedNow && r.Chance(season == Season.Monsoon ? 0.002f : 0.0008f)) p.beetle = r.Range(4f, 12f);
                if (p.beetle < 0f) p.beetle = 0f;
                if (w.rainMm > 5f && !protectedNow && r.Chance(0.0012f)) p.budRot = Math.Max(p.budRot, r.Range(5f, 12f));
                if (p.budRot > 0f) p.budRot = Math.Max(0f, Math.Min(100f, p.budRot + (protectedNow ? -2.5f : (w.rainMm > 0f ? 0.7f : 0.15f))));

                if (w.storm && r.Chance(0.12f)) p.health -= r.Range(2f, 6f); // frond breakage

                float target = 100f * (0.5f + 0.5f * ws) * (0.6f + 0.4f * nf) * (1f - p.beetle / 220f) * (1f - p.budRot / 140f) * (1f - p.weeds / 500f);
                p.health = SimMath.MoveTowards(p.health, target, target > p.health ? 1f : 1.8f);
                if (p.moisture < 0.15f)
                {
                    p.dryDamageDays++;
                    p.health -= 0.8f * (1f - spec.droughtTolerance) * (p.dryDamageDays > 20 ? 2.5f : 1f) * (w.heatwave ? 2f : 1f);
                }
                else p.dryDamageDays = 0;
                p.health = SimMath.Clamp(p.health, 5f, 100f);
                p.waterReceivedToday = 0f;

                if (newYear)
                {
                    p.history.Add(new HarvestRecord { season = (SimCalendar.Year(st.Day) - 1).ToString(), kg = p.yearKg, day = st.Day });
                    if (p.history.Count > 15) p.history.RemoveAt(0);
                    p.yearKg = 0f;
                }
            }
            if (rotted > 0) sim.Journal(rotted + " oil palm bunches rotted on the palm. Harvest every 10 days to avoid losses.", 3);
            else if (ripened > 25) sim.Journal(ripened + " oil palm bunches ripened today. Time for a harvest round.", 1);
        }

        public struct HarvestResult { public int bunches; public float kgGood, kgLow; public float Total { get { return kgGood + kgLow; } } }

        public HarvestResult Harvest(OilPalm p)
        {
            var res = new HarvestResult();
            float w = CurrentBunchWeight(p);
            foreach (int d in p.ripeBunchDays)
            {
                res.bunches++;
                if (d <= OptimalRipeDays) res.kgGood += w;
                else res.kgLow += w * 0.9f;
            }
            p.ripeBunchDays.Clear();
            if (res.bunches == 0) return res;
            sim.Inventory.Add("ffb", res.kgGood);
            sim.Inventory.Add("ffb_low", res.kgLow);
            p.yearKg += res.Total;
            p.lifetimeKg += res.Total;
            sim.State.progress.ffbKgHarvested += res.Total;
            sim.MarkChanged();
            return res;
        }

        public string Fertilize(OilPalm p, string itemId)
        {
            Agronomy.Dose d;
            if (!Agronomy.GetDose(itemId, true, p.ageDays, out d)) return "Not a fertilizer.";
            if (!sim.Inventory.Remove(itemId, d.kg)) return "Not enough " + sim.Config.Item(itemId).name + " in store (need " + d.label + ").";
            ApplyDose(p, d);
            return "Applied " + d.label + " " + sim.Config.Item(itemId).name + " to palm " + p.id + ".";
        }

        public void ApplyDose(OilPalm p, Agronomy.Dose d)
        {
            float uptake = p.moisture > 0.25f ? 1f : 0.6f;
            p.nitrogen = Math.Min(100f, p.nitrogen + d.n * uptake);
            p.phosphorus = Math.Min(100f, p.phosphorus + d.p * uptake);
            p.potassium = Math.Min(100f, p.potassium + d.k * uptake);
            p.micro = Math.Min(100f, p.micro + d.micro * uptake);
            sim.MarkChanged();
        }

        public const float InsecticidePerPalm = 0.02f, FungicidePerPalm = 0.04f;

        public string Spray(OilPalm p, string itemId)
        {
            float qty = itemId == "insecticide" ? InsecticidePerPalm : FungicidePerPalm;
            if (!sim.Inventory.Remove(itemId, qty)) return "No " + sim.Config.Item(itemId).name + " in store.";
            ApplySpray(p, itemId);
            return "Treated palm " + p.id + " with " + sim.Config.Item(itemId).name + ".";
        }

        public void ApplySpray(OilPalm p, string itemId)
        {
            if (itemId == "insecticide") p.beetle *= 0.1f; else p.budRot *= 0.3f;
            p.protectedUntilDay = Math.Max(p.protectedUntilDay, sim.Day + 25);
            sim.MarkChanged();
        }

        public void Weed(OilPalm p) { p.weeds = 0f; sim.MarkChanged(); }
        public void Water(OilPalm p, float litres) { AddWater(p, litres); sim.MarkChanged(); }

        public void Summary(out float avgHealth, out float avgMoisture, out int ripeBunches, out int palmsWithRipe, out float annualKg)
        {
            avgHealth = avgMoisture = annualKg = 0; ripeBunches = palmsWithRipe = 0;
            foreach (var p in Palms)
            {
                avgHealth += p.health; avgMoisture += p.moisture; annualKg += ExpectedAnnualKg(p);
                ripeBunches += p.ripeBunchDays.Count;
                if (p.ripeBunchDays.Count > 0) palmsWithRipe++;
            }
            int n = Math.Max(1, Palms.Count);
            avgHealth /= n; avgMoisture /= n;
        }
    }
}
