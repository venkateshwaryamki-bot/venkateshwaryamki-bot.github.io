using System;
using System.Linq;
using Grameen.Simulation;

/// Scenario tests for the GRAMEEN simulation core. Exit code != 0 on failure.
static class Program
{
    static int failures;
    static void Check(bool ok, string what)
    {
        Console.WriteLine((ok ? "  PASS  " : "  FAIL  ") + what);
        if (!ok) failures++;
    }

    static FarmSimulation NewSim(int seed = 7) { return FarmSimulation.NewGame(SimConfig.CreateDefault(), seed); }

    static int Main()
    {
        Console.WriteLine("== Initial farm");
        var sim = NewSim();
        Check(sim.State.mosambi.Count == 300, "300 mosambi trees (" + sim.State.mosambi.Count + ")");
        Check(sim.State.palms.Count == 570, "570 oil palms (" + sim.State.palms.Count + ")");
        Check(sim.State.plots.Count == 6, "6 leased plots");
        Check(sim.State.mosambi.Select(t => t.id).Distinct().Count() == 300, "unique mosambi IDs");
        Console.WriteLine("  start: " + SimCalendar.FormatDate(sim.Day) + " " + SimCalendar.FormatTime(sim.Minutes) + ", weather " + sim.Weather.Today.condition + " " + sim.Weather.Today.tMax.ToString("0") + "C");

        Console.WriteLine("== Harvest -> inventory -> sale -> cash");
        var tree = sim.State.mosambi.First(t => sim.Mosambi.CanHarvest(t));
        float before = sim.Inventory.Count("mosambi_a") + sim.Inventory.Count("mosambi_b") + sim.Inventory.Count("mosambi_c");
        var hr = sim.Mosambi.Harvest(tree);
        float after = sim.Inventory.Count("mosambi_a") + sim.Inventory.Count("mosambi_b") + sim.Inventory.Count("mosambi_c");
        Check(hr.Total > 5f && Math.Abs(after - before - hr.Total) < 0.01f, "tree " + tree.id + " gave " + hr.Total.ToString("0.0") + " kg (A " + hr.kgA.ToString("0") + " / B " + hr.kgB.ToString("0") + " / C " + hr.kgC.ToString("0") + ")");
        Check(tree.stage == MosambiStage.PostHarvest && tree.fruitCount == 0, "tree enters post-harvest rest");
        double cash0 = sim.State.cash;
        Check(sim.Market.Sell("mosambi_b", 1000f, BuyerType.FruitMarket, false), "sell grade B at fruit market");
        Check(sim.State.cash > cash0, "cash increased by " + SimMath.Rupees(sim.State.cash - cash0));
        Check(sim.Inventory.Count("mosambi_b") < 0.01f, "inventory emptied");

        Console.WriteLine("== Irrigation affects water status");
        var a = NewSim(3); var b = NewSim(3);
        foreach (var p in b.State.pumps) { p.scheduleEnabled = false; p.on = false; }
        a.AdvanceMinutes(20 * 1440); b.AdvanceMinutes(20 * 1440);
        float ma = a.State.palms.Average(p => p.moisture), mb = b.State.palms.Average(p => p.moisture);
        float ha = a.State.palms.Average(p => p.health), hb = b.State.palms.Average(p => p.health);
        Check(ma > mb + 0.15f, "irrigated palms moisture " + ma.ToString("0.00") + " vs dry " + mb.ToString("0.00"));
        Check(ha > hb, "irrigated palms healthier " + ha.ToString("0.0") + " vs " + hb.ToString("0.0"));

        Console.WriteLine("== Hand watering a single tree");
        var w = NewSim(4); var wt = w.State.mosambi[10]; float m0 = wt.moisture; w.Mosambi.Water(wt, 60f);
        Check(wt.moisture > m0 + 0.2f, "moisture " + m0.ToString("0.00") + " -> " + wt.moisture.ToString("0.00"));

        Console.WriteLine("== Ambe bahar flowering induction");
        var f = NewSim(5);
        foreach (var t in f.State.mosambi) if (f.Mosambi.CanHarvest(t) || t.stage == MosambiStage.Developing) { t.stage = MosambiStage.Developing; t.daysSinceFlowering = 221; t.stage = MosambiStage.Mature; f.Mosambi.Harvest(t); }
        f.Irrigation.Zone("mosambi").valveOpen = false;
        f.Irrigation.Pump("bw_mosambi").scheduleEnabled = false; // never run a pump against closed valves
        f.AdvanceMinutes(26 * 1440);
        Check(f.State.mosambi.Average(t => t.restDays) >= 21, "orchard rested: avg rest days " + f.State.mosambi.Average(t => t.restDays).ToString("0"));
        f.Irrigation.Zone("mosambi").valveOpen = true; f.Irrigation.SetPump("bw_mosambi", true);
        f.AdvanceMinutes(5 * 1440);
        int flowering = f.State.mosambi.Count(t => t.stage == MosambiStage.Flowering);
        Check(flowering > 200, flowering + " trees flowering on " + SimCalendar.FormatDate(f.Day));
        f.Irrigation.SetPump("bw_mosambi", false);
        f.Irrigation.Pump("bw_mosambi").scheduleEnabled = true; f.Irrigation.Pump("bw_mosambi").scheduleStartHour = 6; f.Irrigation.Pump("bw_mosambi").scheduleEndHour = 9;
        f.AdvanceMinutes(60 * 1440);
        Check(f.State.mosambi.Average(t => t.fruitCount) > 50, "fruit set: avg " + f.State.mosambi.Average(t => t.fruitCount).ToString("0") + " fruits/tree, health " + f.State.mosambi.Average(t => t.health).ToString("0"));

        Console.WriteLine("== Labour");
        var l = NewSim(6);
        double c0 = l.State.cash;
        l.Labour.Hire(WorkerTask.HarvestPalm, Enterprise.OilPalm, 3, false);
        l.Labour.Hire(WorkerTask.HarvestMosambi, Enterprise.Mosambi, 3, false);
        Check(l.State.workers.Count == 2, "two workers hired");
        float ffb0 = l.Inventory.Count("ffb");
        l.AdvanceMinutes(3 * 1440);
        Check(l.Inventory.Count("ffb") > ffb0, "workers harvested " + SimMath.Kg(l.Inventory.Count("ffb") - ffb0) + " FFB");
        Check(l.Inventory.Count("mosambi_a") + l.Inventory.Count("mosambi_b") > 100, "workers harvested mosambi " + SimMath.Kg(l.Inventory.Count("mosambi_a") + l.Inventory.Count("mosambi_b") + l.Inventory.Count("mosambi_c")));
        var lab = l.Economy.Report(0, l.Day).byCategory;
        Check(lab.ContainsKey(Categories.Labour) && lab[Categories.Labour] < 0, "wages paid " + SimMath.Rupees(lab.ContainsKey(Categories.Labour) ? lab[Categories.Labour] : 0));
        Check(l.State.workers.Count == 0, "contracts ended after 3 days");

        Console.WriteLine("== Leased land crop");
        var g = NewSim(8);
        var plot = g.State.plots[0];
        Check(g.Fields.HireTillage(plot), "hired tillage");
        Check(g.Inventory.Buy("seed_groundnut", 60), "bought seed");
        Check(g.Fields.Sow(plot, "groundnut"), "sowed groundnut in January");
        plot.canalGateOpen = true;
        g.Inventory.Buy("urea", 50); g.Fields.Fertilize(plot);
        g.AdvanceMinutes(112 * 1440);
        Check(plot.stage == PlotStage.Ready, "crop ready on " + SimCalendar.FormatDate(g.Day) + " (yield potential " + plot.yieldPotential.ToString("0.00") + ")");
        Check(g.Fields.Harvest(plot) && g.Inventory.Count("groundnut") > 200, "harvested " + SimMath.Kg(g.Inventory.Count("groundnut")) + " groundnut");

        Console.WriteLine("== Two-year run with a simple farmer policy");
        var y = NewSim(11);
        int lastMonth = -1, maxFl = 0;
        for (int d = 0; d < 730; d++)
        {
            // policy: harvest everything that is ready every 3 days, sell weekly
            if (d % 3 == 0)
            {
                foreach (var t in y.State.mosambi) if (t.stage == MosambiStage.Mature) y.Mosambi.Harvest(t);
                foreach (var p in y.State.palms) if (p.ripeBunchDays.Count > 0) y.Palms.Harvest(p);
            }
            if (d % 7 == 0)
            {
                foreach (var id in new[] { "mosambi_a", "mosambi_b", "mosambi_c" }) y.Market.Sell(id, y.Inventory.Count(id), BuyerType.FruitMarket, true);
                y.Market.Sell("ffb", y.Inventory.Count("ffb"), BuyerType.OilPalmCentre, true);
                y.Market.Sell("ffb_low", y.Inventory.Count("ffb_low"), BuyerType.OilPalmCentre, true);
            }
            if (d % 60 == 0)
            {
                // fertilize, weed and spray everything every two months
                y.Inventory.Buy("urea", 1200); y.Inventory.Buy("mop", 1500); y.Inventory.Buy("micro", 40);
                y.Inventory.Buy("insecticide", 20); y.Inventory.Buy("fungicide", 30);
                foreach (var t in y.State.mosambi) { y.Mosambi.Fertilize(t, "urea"); y.Mosambi.Fertilize(t, "mop"); y.Mosambi.Fertilize(t, "micro"); y.Mosambi.Weed(t); if (t.psylla > 5) y.Mosambi.Spray(t, "insecticide"); if (t.canker + t.gummosis > 5) y.Mosambi.Spray(t, "fungicide"); }
                foreach (var p in y.State.palms) { y.Palms.Fertilize(p, "urea"); y.Palms.Fertilize(p, "mop"); y.Palms.Weed(p); if (p.beetle > 5) y.Palms.Spray(p, "insecticide"); if (p.budRot > 5) y.Palms.Spray(p, "fungicide"); }
            }
            // seasonal irrigation: long hours in summer, off in the monsoon; mosambi rested before the Mrig bahar
            int mo = y.Month;
            var pp = y.Irrigation.Pump("bw_palm"); var pmo = y.Irrigation.Pump("bw_mosambi");
            pp.scheduleEnabled = !(mo >= 6 && mo <= 8); pp.scheduleStartHour = 0; pp.scheduleEndHour = mo >= 2 && mo <= 5 ? 22 : 10;
            bool restOrchard = mo == 4 || (mo == 5 && SimCalendar.DayOfMonth(y.Day) < 10);
            pmo.scheduleEnabled = !restOrchard && !(mo >= 6 && mo <= 8); pmo.scheduleStartHour = 5; pmo.scheduleEndHour = mo >= 2 && mo <= 5 ? 11 : 8;
            y.Irrigation.Zone("mosambi").valveOpen = !restOrchard;
            foreach (var p in y.State.pumps) if (p.broken) y.Irrigation.Repair(p.borewellId);
            y.AdvanceMinutes(1440);
            maxFl = Math.Max(maxFl, y.State.mosambi.Count(t => t.stage == MosambiStage.Flowering));
            if (y.Month != lastMonth)
            {
                lastMonth = y.Month;
                float mh, mm, ee; int mat, fl; y.Mosambi.Summary(out mh, out mm, out mat, out fl, out ee);
                float ph, pm, ak; int rb, pr; y.Palms.Summary(out ph, out pm, out rb, out pr, out ak);
                Console.WriteLine(string.Format("  {0,-17} cash {1,12} | mosambi h{2,3:0} m{3:0.00} fl{4,3} | palm h{5,3:0} m{6:0.00} | FFB {7,8} mos {8,8} | rain {9,4:0}mm | fruit/tree {10,4:0} {11:0}g",
                    SimCalendar.FormatDate(y.Day), SimMath.Rupees(y.State.cash), mh, mm, maxFl, ph, pm, SimMath.Kg(y.State.progress.ffbKgHarvested), SimMath.Kg(y.State.progress.mosambiKgHarvested), y.State.seasonRainMm, y.State.mosambi.Average(t => t.fruitCount), y.State.mosambi.Average(t => t.fruitWeightG)));
                maxFl = 0;
            }
        }
        var rep = y.Economy.Report(0, y.Day);
        Console.WriteLine("  Revenue " + SimMath.Rupees(rep.grossRevenue) + "  Opex " + SimMath.Rupees(rep.operatingExpenses) + "  Net " + SimMath.Rupees(rep.NetIncome));
        Check(y.State.progress.mosambiKgHarvested > 16000, "mosambi re-flowered and cropped: " + SimMath.Kg(y.State.progress.mosambiKgHarvested));
        Check(y.State.progress.ffbKgHarvested > 30000, "2-year FFB " + SimMath.Kg(y.State.progress.ffbKgHarvested));
        Check(y.State.palms.Average(p => p.health) > 70, "well-managed palms healthy: health " + y.State.palms.Average(p => p.health).ToString("0"));
        Check(y.State.journal.Count > 20, "journal has " + y.State.journal.Count + " entries");
        Console.WriteLine("  Last journal entries:");
        foreach (var j in y.State.journal.Skip(y.State.journal.Count - 6)) Console.WriteLine("    [" + SimCalendar.FormatDate(j.day) + "] " + j.text);

        Console.WriteLine(failures == 0 ? "\nALL CHECKS PASSED" : "\n" + failures + " CHECK(S) FAILED");
        return failures == 0 ? 0 : 1;
    }
}
