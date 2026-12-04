using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    /// <summary>Random world events that change real simulation state.</summary>
    public class EventSystem : ISimSystem
    {
        FarmSimulation sim;
        public void Attach(FarmSimulation s) { sim = s; }
        public void OnHour(int hour) { }

        public void OnDayStart()
        {
            var st = sim.State;
            var r = st.rng;
            int m = sim.Month;
            Season season = SimCalendar.SeasonOf(m);

            // Pest outbreak sweeping through a block.
            if (r.Chance(season == Season.Monsoon ? 0.02f : 0.007f))
            {
                if (r.Chance(0.6f))
                {
                    int hit = 0;
                    foreach (var t in st.mosambi)
                        if (st.Day >= t.protectedUntilDay && r.Chance(0.3f)) { t.psylla = Math.Max(t.psylla, r.Range(10f, 30f)); hit++; }
                    sim.Journal("Pest alert: citrus psylla outbreak in the mosambi orchard (" + hit + " trees). Spray insecticide soon.", 3);
                }
                else
                {
                    int hit = 0;
                    foreach (var p in st.palms)
                        if (st.Day >= p.protectedUntilDay && r.Chance(0.15f)) { p.beetle = Math.Max(p.beetle, r.Range(10f, 25f)); hit++; }
                    sim.Journal("Pest alert: rhinoceros beetles are boring into " + hit + " oil palm crowns.", 3);
                }
            }

            // Borewell yield collapse in the hot months.
            if ((m >= 2 && m <= 4) && r.Chance(0.012f))
            {
                var p = st.pumps[r.Range(0, 2)];
                if (p.yieldFactor > 0.7f)
                {
                    p.yieldFactor = 0.5f;
                    p.yieldRecoveryDay = st.Day + r.Range(25, 50);
                    sim.Journal("Borewell failure: water table dropped - " + sim.Irrigation.Spec(p.borewellId).name + " yield has halved. Flush the borewell or wait for the monsoon.", 3);
                }
            }

            // Monsoon break (drought spell).
            if (m >= 5 && m <= 7 && st.droughtDaysLeft == 0 && r.Chance(0.01f))
            {
                int days = r.Range(15, 30);
                sim.Weather.StartDrought(days);
                sim.Journal("Monsoon break: the IMD forecasts a dry spell of about " + days + " days. Plan irrigation carefully.", 3);
            }

            // Labour shortage.
            if (st.Day > st.labourShortageUntilDay && r.Chance(m == 6 || m == 10 ? 0.03f : 0.01f))
            {
                st.labourShortageUntilDay = st.Day + r.Range(5, 11);
                sim.Journal("Labour shortage: most workers have gone for paddy transplanting / cotton picking. Wages are up.", 2);
            }

            // Market shocks and buyer contracts.
            if (r.Chance(0.02f))
            {
                string[] items = { "mosambi_a", "mosambi_b", "tomato", "maize", "groundnut", "chilli" };
                string item = items[r.Range(0, items.Length)];
                bool up = r.Chance(0.5f);
                float mult = up ? r.Range(1.2f, 1.45f) : r.Range(0.65f, 0.82f);
                sim.Market.Shock(item, mult, r.Range(6, 14));
                sim.Journal("Market news: " + sim.Config.Item(item).name + " prices " + (up ? "jump" : "crash") + " " + Math.Abs((mult - 1f) * 100f).ToString("0") + "% on " + (up ? "strong demand from Hyderabad." : "heavy arrivals."), up ? 1 : 2);
            }
            if (r.Chance(0.008f))
            {
                sim.Market.Shock("mosambi_a", 1.3f, 5);
                sim.Journal("Harvest opportunity: a juice-bar chain will pay 30% extra for Grade A mosambi at the Fruit Trading Centre for 5 days.", 1);
            }
        }
    }

    /// <summary>Gameplay-driven progression. Stages unlock content; there is no way to buy a stage.</summary>
    public class ProgressionSystem : ISimSystem
    {
        FarmSimulation sim;
        public void Attach(FarmSimulation s) { sim = s; }
        public void OnHour(int hour) { }

        public static readonly string[] StageNames = { "", "Family farmer", "Modern agricultural farmer", "Agricultural entrepreneur", "Large agricultural estate owner", "Agricultural business empire" };

        public struct Goal { public string text; public float progress; public bool Done { get { return progress >= 1f; } } }

        public List<Goal> CurrentGoals()
        {
            var g = new List<Goal>();
            var p = sim.State.progress;
            switch (p.stage)
            {
                case 1:
                    g.Add(new Goal { text = "Harvest 8 t of mosambi", progress = p.mosambiKgHarvested / 8000f });
                    g.Add(new Goal { text = "Harvest 4 t of oil palm FFB", progress = p.ffbKgHarvested / 4000f });
                    g.Add(new Goal { text = "Earn ₹3,00,000 from sales", progress = (float)(p.totalSales / 300000.0) });
                    g.Add(new Goal { text = "Grow and harvest a crop on the leased land", progress = p.fieldCropsHarvested });
                    g.Add(new Goal { text = "Keep orchard health above 75% for 30 days", progress = p.healthyStreakDays / 30f });
                    break;
                case 2:
                    g.Add(new Goal { text = "Earn ₹12,00,000 total sales", progress = (float)(p.totalSales / 1200000.0) });
                    g.Add(new Goal { text = "Own a rotavator and a sprayer", progress = (sim.State.ownedMachines.Contains("rotavator") ? 0.5f : 0f) + (sim.State.ownedMachines.Contains("sprayer") ? 0.5f : 0f) });
                    g.Add(new Goal { text = "Harvest 4 leased-land crops", progress = p.fieldCropsHarvested / 4f });
                    g.Add(new Goal { text = "Hire 30 worker-contracts", progress = p.workersHired / 30f });
                    break;
                default:
                    g.Add(new Goal { text = "Stage " + (p.stage + 1) + " content arrives in Milestone 5 (land expansion, processing units).", progress = 0f });
                    break;
            }
            return g;
        }

        public void OnDayStart()
        {
            var p = sim.State.progress;
            float h = 0f;
            foreach (var t in sim.State.mosambi) h += t.health;
            h /= Math.Max(1, sim.State.mosambi.Count);
            p.healthyStreakDays = h >= 75f ? p.healthyStreakDays + 1 : 0;
            if (p.stage >= 3) return;
            var goals = CurrentGoals();
            foreach (var g in goals) if (!g.Done) return;
            p.stage++;
            sim.Journal("PROMOTION! You are now a " + StageNames[p.stage] + ". " + (p.stage == 2 ? "Chilli and turmeric seed, and the boom sprayer are now available." : "New opportunities await."), 1);
        }
    }
}
