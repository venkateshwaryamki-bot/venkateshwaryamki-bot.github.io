using System;

namespace Grameen.Simulation
{
    /// <summary>Shared agronomic formulas: canopy, root-zone water, nutrient doses.</summary>
    public static class Agronomy
    {
        public static float AgeYears(int ageDays) { return ageDays / 365f; }

        public static float CanopyArea(TreeSpec spec, int ageDays)
        {
            float t = SimMath.SmoothStep(0f, spec.yearsToMaturity, AgeYears(ageDays));
            return Math.Max(2f, spec.canopyAreaAtMaturity * t);
        }

        /// <summary>Root-zone storage at field capacity in litres. Black soil holds more water than red soil.</summary>
        public static float RootZoneCapacity(TreeSpec spec, int ageDays, SoilType soil)
        {
            float size = 0.5f + 0.5f * SimMath.SmoothStep(0f, spec.yearsToMaturity, AgeYears(ageDays));
            float soilFactor = soil == SoilType.Black ? 1.25f : (soil == SoilType.Red ? 0.8f : 1f);
            return spec.rootZoneLitres * size * soilFactor;
        }

        /// <summary>Hourly water balance for a tree. Returns the new moisture fraction.</summary>
        public static float HourlyWaterBalance(float moisture, float capacityL, float canopyM2, float kc, float et0, int hour, float rainMm, SoilType soil)
        {
            float et = et0 * kc * canopyM2 * WeatherSystem.HourlyEtWeight(hour);
            // Stomata close as the soil dries: transpiration falls below 30% moisture.
            float supply = moisture < 0.3f ? Math.Max(0f, moisture / 0.3f) : 1f;
            moisture -= et * supply / capacityL;
            if (rainMm > 0f)
            {
                float catchArea = Math.Max(9f, canopyM2 * 1.6f);
                moisture += rainMm * catchArea / capacityL;
            }
            if (moisture > 1f)
            {
                // Red soil drains quickly; black cotton soil stays waterlogged for longer.
                float drain = soil == SoilType.Red ? 0.45f : (soil == SoilType.Black ? 0.06f : 0.15f);
                moisture -= (moisture - 1f) * drain;
                if (moisture > 1.35f) moisture = 1.35f;
            }
            return moisture < 0f ? 0f : moisture;
        }

        /// <summary>0..1 nutrient sufficiency from N/P/K/micronutrient indices.</summary>
        public static float NutrientFactor(float n, float p, float k, float micro)
        {
            return SimMath.Clamp01((0.35f * n + 0.15f * p + 0.3f * k + 0.2f * micro) / 55f);
        }

        public static string NutrientLabel(float v)
        {
            if (v >= 70f) return "High";
            if (v >= 45f) return "Adequate";
            if (v >= 25f) return "Low";
            return "Deficient";
        }

        public struct Dose
        {
            public float kg;
            public float n, p, k, micro;
            public string label;
        }

        /// <summary>Per-tree fertilizer doses (recommended split doses for the tree's age).</summary>
        public static bool GetDose(string itemId, bool palm, int ageDays, out Dose dose)
        {
            float scale = SimMath.Clamp(0.4f + AgeYears(ageDays) * 0.15f, 0.4f, 1.6f);
            if (palm) scale *= 2.6f;
            dose = new Dose();
            switch (itemId)
            {
                case "urea": dose.kg = 0.3f * scale; dose.n = 28f; break;
                case "dap": dose.kg = 0.25f * scale; dose.p = 28f; dose.n = 7f; break;
                case "mop": dose.kg = 0.25f * scale * (palm ? 1.4f : 1f); dose.k = 30f; break;
                case "micro": dose.kg = 0.05f * scale; dose.micro = 35f; break;
                case "fym": dose.kg = 10f * scale; dose.n = 6f; dose.p = 4f; dose.k = 6f; dose.micro = 6f; break;
                default: return false;
            }
            dose.label = dose.kg < 1f ? (dose.kg * 1000f).ToString("0") + " g" : dose.kg.ToString("0.#") + " kg";
            return true;
        }

        public static readonly string[] FertilizerIds = { "urea", "dap", "mop", "micro", "fym" };
    }
}
