using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    /// <summary>Seasonal crops on the leased land: tillage, sowing windows, water,
    /// nitrogen, weeds and pests reduce the yield potential day by day.</summary>
    public class FieldSystem : ISimSystem
    {
        public const float RootZoneMm = 110f;
        public const int TillGrid = 8;
        FarmSimulation sim;
        public void Attach(FarmSimulation s) { sim = s; }

        public float AreaM2(FieldPlot p) { return p.sizeX * p.sizeZ; }

        public float Kc(FieldPlot p)
        {
            if (p.stage != PlotStage.Growing && p.stage != PlotStage.Ready) return 0.25f; // bare soil evaporation
            return SimMath.Lerp(0.45f, 1.15f, Math.Min(1f, p.growth * 1.8f)) * (p.growth > 0.85f ? 0.8f : 1f);
        }

        public static float WaterStress(FieldPlot p, CropSpec crop)
        {
            float need = crop != null && crop.id == "paddy" ? 0.85f : 0.5f;
            if (p.moisture > 1.05f && (crop == null || crop.id != "paddy")) return 0.75f;
            return p.moisture >= need ? 1f : p.moisture / need;
        }

        public void OnHour(int hour)
        {
            float et0 = sim.Weather.Et0Today();
            float rain = sim.Weather.RainThisHour(hour);
            foreach (var p in sim.State.plots)
            {
                float etMm = et0 * Kc(p) * WeatherSystem.HourlyEtWeight(hour);
                float supply = p.moisture < 0.3f ? p.moisture / 0.3f : 1f;
                p.moisture -= etMm * supply / RootZoneMm;
                p.moisture += rain / RootZoneMm;
                if (p.moisture > 1f) p.moisture -= (p.moisture - 1f) * 0.12f;
                p.moisture = SimMath.Clamp(p.moisture, 0f, 1.3f);
            }
        }

        public void AddWater(FieldPlot p, float litres)
        {
            float mm = litres / AreaM2(p);
            p.moisture = Math.Min(1.3f, p.moisture + mm / RootZoneMm);
        }

        public void OnDayStart()
        {
            var st = sim.State;
            var r = st.rng;
            var w = sim.Weather.Today;
            Season season = SimCalendar.SeasonOf(sim.Month);
            foreach (var p in st.plots)
            {
                float weedGrowth = season == Season.Monsoon ? 1.4f : (season == Season.Summer ? 0.2f : 0.7f);
                p.weeds = Math.Min(100f, p.weeds + weedGrowth * (p.moisture > 0.35f ? 1.2f : 0.5f));
                if (p.stage == PlotStage.Fallow || p.stage == PlotStage.Harvested) continue;
                if (p.stage == PlotStage.Tilled)
                {
                    // Weeds slowly re-infest tilled ground; after 45 days it reverts to fallow.
                    if (p.weeds > 60f) { p.stage = PlotStage.Fallow; Array.Clear(p.tilled, 0, p.tilled.Length); }
                    continue;
                }
                var crop = sim.Config.Crop(p.cropId);
                if (crop == null) continue;
                float ws = WaterStress(p, crop);
                float nf = SimMath.Clamp01(p.nitrogen / (45f * crop.nitrogenNeed));
                p.nitrogen = Math.Max(0f, p.nitrogen - 0.35f * crop.nitrogenNeed * (p.stage == PlotStage.Growing ? 1f : 0.2f));

                if (p.pest > 0f) p.pest = Math.Min(100f, p.pest + 0.8f);
                else if (r.Chance(season == Season.Monsoon ? 0.02f : 0.008f)) p.pest = r.Range(4f, 10f);

                if (p.stage == PlotStage.Growing)
                {
                    p.growth = Math.Min(1f, p.growth + 1f / crop.durationDays);
                    float penalty = ((1f - ws) * 0.9f + (1f - nf) * 0.55f + p.weeds / 100f * 0.45f + p.pest / 100f * 0.6f) / crop.durationDays;
                    if (w.storm && p.growth > 0.6f) penalty += 0.02f;
                    p.yieldPotential = Math.Max(0.05f, p.yieldPotential - penalty);
                    p.health = SimMath.Clamp(100f * ws * (0.5f + 0.5f * nf) * (1f - p.weeds / 250f) * (1f - p.pest / 200f), 0f, 100f);
                    if (p.growth >= 1f)
                    {
                        p.stage = PlotStage.Ready;
                        p.readyDays = 0;
                        sim.Journal(p.name + ": " + crop.name + " is ready for harvest.", 1);
                    }
                }
                else if (p.stage == PlotStage.Ready)
                {
                    p.readyDays++;
                    if (p.readyDays > 20) p.yieldPotential = Math.Max(0.05f, p.yieldPotential - 0.012f);
                }
            }
        }

        // ---------- actions ----------

        public void MarkTilled(FieldPlot p, float localX, float localZ)
        {
            if (p.stage != PlotStage.Fallow && p.stage != PlotStage.Tilled && p.stage != PlotStage.Harvested) return;
            int cx = (int)(localX / p.sizeX * TillGrid), cz = (int)(localZ / p.sizeZ * TillGrid);
            if (cx < 0 || cz < 0 || cx >= TillGrid || cz >= TillGrid) return;
            int idx = cz * TillGrid + cx;
            if (p.tilled[idx]) return;
            p.tilled[idx] = true;
            if (p.stage != PlotStage.Tilled && p.TilledFraction() >= 0.85f)
            {
                p.stage = PlotStage.Tilled;
                p.weeds = 5f;
                p.cropId = "";
                sim.Journal(p.name + " is ploughed and ready for sowing.", 1);
            }
            sim.MarkChanged();
        }

        /// <summary>Hire a custom tillage operator instead of ploughing yourself.</summary>
        public bool HireTillage(FieldPlot p)
        {
            if (p.stage == PlotStage.Growing || p.stage == PlotStage.Ready) return false;
            if (!sim.Economy.TrySpend(sim.Config.economy.tillingServicePerAcre * p.acres, Categories.MachineryRental, Enterprise.LeasedLand, "Hired rotavator for " + p.name)) return false;
            for (int i = 0; i < p.tilled.Length; i++) p.tilled[i] = true;
            p.stage = PlotStage.Tilled;
            p.weeds = 5f;
            p.cropId = "";
            sim.Journal("Hired tractor ploughed " + p.name + ".", 0);
            sim.MarkChanged();
            return true;
        }

        public bool CanSow(FieldPlot p, CropSpec crop, out string reason)
        {
            reason = null;
            if (p.stage != PlotStage.Tilled) { reason = "Plough the plot first (tractor + rotavator, or hire)."; return false; }
            if (!crop.unlockedAtStart && sim.State.progress.stage < 2) { reason = crop.name + " unlocks at Stage 2."; return false; }
            if (Array.IndexOf(crop.sowingMonths, sim.Month) < 0) { reason = "Not the sowing season for " + crop.name + "."; return false; }
            float seed = crop.seedPerAcre * p.acres;
            if (sim.Inventory.Count(crop.seedItem) + 0.001f < seed) { reason = "Need " + seed.ToString("0.#") + " " + sim.Config.Item(crop.seedItem).unit + " of " + sim.Config.Item(crop.seedItem).name + "."; return false; }
            return true;
        }

        public bool Sow(FieldPlot p, string cropId)
        {
            var crop = sim.Config.Crop(cropId);
            string reason = null;
            if (crop == null || !CanSow(p, crop, out reason)) { if (crop != null) sim.Journal(reason, 2); return false; }
            sim.Inventory.Remove(crop.seedItem, crop.seedPerAcre * p.acres);
            p.cropId = cropId;
            p.stage = PlotStage.Growing;
            p.sownDay = sim.Day;
            p.growth = 0f;
            p.yieldPotential = 1f;
            p.health = 100f;
            p.pest = 0f;
            sim.Journal("Sowed " + crop.name + " on " + p.name + ". Expected harvest in " + crop.durationDays + " days.", 1);
            sim.MarkChanged();
            return true;
        }

        public string Fertilize(FieldPlot p)
        {
            float kg = 50f * p.acres;
            if (p.stage != PlotStage.Growing && p.stage != PlotStage.Tilled) return "Nothing to fertilize.";
            if (!sim.Inventory.Remove("urea", kg)) return "Need " + kg.ToString("0") + " kg urea.";
            p.nitrogen = Math.Min(100f, p.nitrogen + 35f);
            sim.MarkChanged();
            return "Top-dressed " + p.name + " with " + kg.ToString("0") + " kg urea.";
        }

        public string Spray(FieldPlot p)
        {
            float l = 0.5f * p.acres;
            if (!sim.Inventory.Remove("insecticide", l)) return "Need " + l.ToString("0.#") + " L insecticide.";
            p.pest = 0f;
            sim.MarkChanged();
            return "Sprayed " + p.name + ".";
        }

        public string Weed(FieldPlot p)
        {
            float l = 1f * p.acres;
            if (!sim.Inventory.Remove("herbicide", l)) return "Need " + l.ToString("0.#") + " L herbicide (or hire workers).";
            p.weeds = Math.Max(0f, p.weeds - 70f);
            sim.MarkChanged();
            return "Weeds controlled on " + p.name + ".";
        }

        public void ToggleGate(FieldPlot p) { p.canalGateOpen = !p.canalGateOpen; sim.MarkChanged(); }

        public float HarvestCost(FieldPlot p)
        {
            return (p.cropId == "paddy" || p.cropId == "maize" ? 2600f : 4200f) * p.acres;
        }

        public float ExpectedYieldKg(FieldPlot p)
        {
            var crop = sim.Config.Crop(p.cropId);
            return crop == null ? 0f : crop.yieldPerAcreKg * p.acres * p.yieldPotential;
        }

        public bool Harvest(FieldPlot p)
        {
            if (p.stage != PlotStage.Ready) return false;
            var crop = sim.Config.Crop(p.cropId);
            bool machine = p.cropId == "paddy" || p.cropId == "maize";
            if (!sim.Economy.TrySpend(HarvestCost(p), machine ? Categories.MachineryRental : Categories.Labour, Enterprise.LeasedLand,
                (machine ? "Combine harvester hire: " : "Harvest crew: ") + p.name)) return false;
            float kg = ExpectedYieldKg(p);
            sim.Inventory.Add(crop.produceItem, kg);
            p.history.Add(new HarvestRecord { season = SimCalendar.CropSeason(p.sownDay) + " " + crop.name, kg = kg, gradeAShare = p.yieldPotential, day = sim.Day });
            p.stage = PlotStage.Harvested;
            Array.Clear(p.tilled, 0, p.tilled.Length);
            p.growth = 0f;
            p.weeds = 50f;
            sim.State.progress.fieldCropsHarvested++;
            sim.Journal("Harvested " + SimMath.Kg(kg) + " of " + crop.name + " from " + p.name + ".", 1);
            sim.MarkChanged();
            return true;
        }

        public FieldPlot PlotAt(float x, float z)
        {
            foreach (var p in sim.State.plots)
                if (x >= p.x && x <= p.x + p.sizeX && z >= p.z && z <= p.z + p.sizeZ) return p;
            return null;
        }

        public string StageLabel(FieldPlot p)
        {
            var crop = sim.Config.Crop(p.cropId);
            switch (p.stage)
            {
                case PlotStage.Fallow: return p.TilledFraction() > 0f ? "Ploughing " + (p.TilledFraction() * 100f).ToString("0") + "%" : "Fallow";
                case PlotStage.Tilled: return "Ploughed - ready to sow";
                case PlotStage.Growing: return crop.name + " " + (p.growth * 100f).ToString("0") + "% grown";
                case PlotStage.Ready: return crop.name + " ready to harvest";
                default: return "Harvested (stubble)";
            }
        }
    }
}
