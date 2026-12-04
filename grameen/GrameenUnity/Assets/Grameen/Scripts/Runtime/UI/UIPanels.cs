using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Farm management screens. Opening one pauses game time.</summary>
    public partial class UIManager
    {
        static readonly UIPanel[] TabOrder = { UIPanel.Overview, UIPanel.Trees, UIPanel.Irrigation, UIPanel.Labour, UIPanel.Inventory, UIPanel.Market, UIPanel.Finance, UIPanel.Machinery, UIPanel.Build, UIPanel.Weather, UIPanel.Goals, UIPanel.Journal, UIPanel.SaveLoad, UIPanel.Settings };
        static readonly string[] TabNames = { "Overview", "Trees", "Irrigation", "Labour", "Inventory", "Market", "Finance", "Machinery", "Home", "Weather", "Goals", "Journal", "Save / Load", "Settings" };

        bool treeTabPalm; int treeView; // 0 health 1 water 2 crop
        int hireTask = 1, hireDays = 3; bool hireSupervisor; int hireBlock;
        int financeRange;

        void DrawPanel()
        {
            Rect r = new Rect(20, 16, W - 40, H - 32);
            GUI.Box(r, GUIContent.none, Styles.Panel);
            // Tab column
            float tx = r.x + 8, ty = r.y + 10, tw = 170;
            GUI.Label(new Rect(tx + 6, ty, tw, 30), sim.State.farmName, Styles.Header);
            ty += 36;
            float th = Mathf.Min(38f, (r.height - 110f) / TabOrder.Length);
            for (int i = 0; i < TabOrder.Length; i++)
            {
                if (GUI.Button(new Rect(tx, ty, tw, th - 2), TabNames[i], shownPanel == TabOrder[i] || (shownPanel == UIPanel.Bank && TabOrder[i] == UIPanel.Finance) ? Styles.TabOn : Styles.Tab))
                { panel = TabOrder[i]; scroll = scroll2 = Vector2.zero; GameManager.Instance.Audio.Click(); }
                ty += th;
            }
            if (GUI.Button(new Rect(tx, r.yMax - 50, tw, 40), "Main menu", Styles.Danger)) { panel = UIPanel.None; GameManager.Instance.ReturnToMenu(); return; }
            if (GUI.Button(new Rect(r.xMax - 110, r.y + 8, 100, 38), "Close ✕", Styles.Primary)) { ClosePanel(); return; }

            Rect c = new Rect(r.x + tw + 24, r.y + 10, r.width - tw - 34, r.height - 20);
            GUILayout.BeginArea(c);
            GUILayout.Label(PanelTitle(shownPanel), Styles.Title);
            switch (shownPanel)
            {
                case UIPanel.Overview: DrawOverview(); break;
                case UIPanel.Trees: DrawTrees(c); break;
                case UIPanel.Irrigation: DrawIrrigation(); break;
                case UIPanel.Labour: DrawLabour(); break;
                case UIPanel.Inventory: DrawInventory(); break;
                case UIPanel.Market: DrawMarket(); break;
                case UIPanel.Finance: DrawFinance(); break;
                case UIPanel.Bank: DrawBank(); break;
                case UIPanel.Machinery: DrawMachinery(); break;
                case UIPanel.Build: DrawHome(); break;
                case UIPanel.Weather: DrawWeather(); break;
                case UIPanel.Goals: DrawGoals(); break;
                case UIPanel.Journal: DrawJournal(); break;
                case UIPanel.SaveLoad: DrawSaveLoad(); break;
                case UIPanel.Settings: DrawSettings(); break;
            }
            GUILayout.EndArea();
        }

        static string PanelTitle(UIPanel p)
        {
            switch (p)
            {
                case UIPanel.Overview: return "Farm overview";
                case UIPanel.Trees: return "Orchards & plantation";
                case UIPanel.Irrigation: return "Water & irrigation";
                case UIPanel.Labour: return "Labour";
                case UIPanel.Inventory: return "Store rooms";
                case UIPanel.Market: return "Market prices";
                case UIPanel.Finance: return "Accounts";
                case UIPanel.Bank: return "Grameena Bank";
                case UIPanel.Machinery: return "Machinery";
                case UIPanel.Build: return "Farmhouse";
                case UIPanel.Weather: return "Weather";
                case UIPanel.Goals: return "Progress";
                case UIPanel.Journal: return "Farm diary";
                case UIPanel.SaveLoad: return "Save & load";
                default: return "Settings";
            }
        }

        // ------------------------------------------------------------------ Overview
        void DrawOverview()
        {
            var gm = GameManager.Instance;
            var o = gm.Farm.Current;
            var st = sim.State;
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.Label(SimCalendar.FormatDate(sim.Day) + " · " + SimCalendar.FormatTime(sim.Minutes) + " · " + ProgressionSystem.StageNames[Mathf.Clamp(st.progress.stage, 1, 5)], Styles.Small);
            GUILayout.BeginHorizontal();
            Stat("Cash", SimMath.Rupees(st.cash));
            Stat("Loan", SimMath.Rupees(st.loanOutstanding));
            Stat("Produce in store", SimMath.Kg(sim.Inventory.TotalProduceKg()));
            Stat("Workers today", o.workersPresent + " / " + st.workers.Count);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            GUILayout.BeginVertical(Styles.Box);
            GUILayout.Label("<b>Mosambi</b> · 3 acres · " + st.mosambi.Count + " trees · red soil", Styles.Label);
            GUILayout.Label("Health " + o.mosHealth.ToString("0") + "%", Styles.Small); LBar(o.mosHealth / 100f, HealthColor(o.mosHealth));
            GUILayout.Label("Soil water " + Pct(o.mosMoisture), Styles.Small); LBar(o.mosMoisture, WaterColor(o.mosMoisture));
            GUILayout.Label("Flowering " + o.mosFlowering + " · Ready to pick " + o.mosMature + " · Crop on trees ≈ " + SimMath.Kg(o.mosExpectedKg), Styles.Small);
            GUILayout.Label("Bahar window now: " + MosambiSystem.BaharWindow(SimCalendar.DayOfYear(sim.Day)), Styles.Small);
            if (LButton("Manage mosambi", true, 36)) { panel = UIPanel.Trees; treeTabPalm = false; }
            GUILayout.EndVertical();
            GUILayout.BeginVertical(Styles.Box);
            GUILayout.Label("<b>Oil palm</b> · 10 acres · " + st.palms.Count + " palms · black soil", Styles.Label);
            GUILayout.Label("Health " + o.palmHealth.ToString("0") + "%", Styles.Small); LBar(o.palmHealth / 100f, HealthColor(o.palmHealth));
            GUILayout.Label("Soil water " + Pct(o.palmMoisture), Styles.Small); LBar(o.palmMoisture, WaterColor(o.palmMoisture));
            GUILayout.Label("Ripe bunches " + o.ripeBunches + " on " + o.palmsWithRipe + " palms · yield ≈ " + SimMath.Kg(o.palmAnnualKg) + "/yr", Styles.Small);
            if (LButton("Manage oil palm", true, 36)) { panel = UIPanel.Trees; treeTabPalm = true; }
            GUILayout.EndVertical();
            GUILayout.BeginVertical(Styles.Box);
            GUILayout.Label("<b>Leased land</b> · 6 acres · rent " + SimMath.Rupees(sim.Config.economy.leaseRentPerAcrePerYear * sim.Config.leasedAcres) + "/yr", Styles.Label);
            foreach (var p in st.plots) GUILayout.Label(p.name + ": " + sim.Fields.StageLabel(p), Styles.Small);
            GUILayout.Label("Canal: " + (st.canalFlowing ? "flowing" : "closed"), Styles.Small);
            GUILayout.EndVertical();
            GUILayout.EndHorizontal();

            GUILayout.Label("Attention", Styles.Header);
            if (gm.Farm.Alerts.Count == 0) GUILayout.Label("All good on the farm.", Styles.Small);
            foreach (var a in gm.Farm.Alerts) GUILayout.Label("• " + a.Key, Styles.Label);

            GUILayout.Label("Go to", Styles.Header);
            GUILayout.BeginHorizontal();
            foreach (var lm in gm.World.landmarks)
                if (LButton(lm.Key, true, 36)) { panel = UIPanel.None; gm.Cam.FocusAerial(lm.Value, 140f); }
            GUILayout.EndHorizontal();
            GUILayout.EndScrollView();
        }

        void Stat(string label, string value)
        {
            GUILayout.BeginVertical(Styles.Box);
            GUILayout.Label(label, Styles.Small);
            GUILayout.Label(value, Styles.Big);
            GUILayout.EndVertical();
        }

        // ------------------------------------------------------------------ Trees
        void DrawTrees(Rect area)
        {
            var gm = GameManager.Instance;
            GUILayout.BeginHorizontal();
            if (LButton("Mosambi (300)", true, 36, !treeTabPalm ? Styles.TabOn : Styles.Button)) treeTabPalm = false;
            if (LButton("Oil palm (" + sim.State.palms.Count + ")", true, 36, treeTabPalm ? Styles.TabOn : Styles.Button)) treeTabPalm = true;
            GUILayout.Space(20);
            string[] views = { "Health", "Water", treeTabPalm ? "Ripe bunches" : "Crop stage" };
            for (int i = 0; i < 3; i++) if (LButton(views[i], true, 36, treeView == i ? Styles.TabOn : Styles.Button)) treeView = i;
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            // Heat map grid: tap a cell to inspect that tree.
            int cols = treeTabPalm ? FarmLayout.PalmCols : FarmLayout.MosambiCols;
            int rows = treeTabPalm ? FarmLayout.PalmRows : FarmLayout.MosambiRows;
            float gridW = Mathf.Min(area.width * 0.5f, 520f);
            float cell = Mathf.Floor(Mathf.Min(gridW / cols, (area.height - 140f) / rows));
            Rect gr = GUILayoutUtility.GetRect(cols * cell, rows * cell, GUILayout.Width(cols * cell), GUILayout.Height(rows * cell));
            if (treeTabPalm)
            {
                for (int i = 0; i < sim.State.palms.Count; i++)
                {
                    var p = sim.State.palms[i];
                    Rect cr = new Rect(gr.x + p.col * cell, gr.y + (rows - 1 - p.row) * cell, cell - 1, cell - 1);
                    Color col = treeView == 0 ? HealthColor(p.health) : (treeView == 1 ? WaterColor(p.moisture) : (p.ripeBunchDays.Count > 0 ? new Color(0.9f, 0.3f, 0.05f) : new Color(0.25f, 0.3f, 0.25f)));
                    GUI.DrawTexture(cr, Styles.Tex(col));
                    if (GUI.Button(cr, GUIContent.none, GUIStyle.none)) { OpenTreeInspector(true, i); gm.Trees.SelectedPalm = i; gm.Trees.SelectedMosambi = -1; }
                }
            }
            else
            {
                for (int i = 0; i < sim.State.mosambi.Count; i++)
                {
                    var t = sim.State.mosambi[i];
                    Rect cr = new Rect(gr.x + t.col * cell, gr.y + (rows - 1 - t.row) * cell, cell - 1, cell - 1);
                    Color col;
                    if (treeView == 0) col = HealthColor(t.health);
                    else if (treeView == 1) col = WaterColor(t.moisture);
                    else
                    {
                        switch (t.stage)
                        {
                            case MosambiStage.Flowering: col = Color.white; break;
                            case MosambiStage.FruitSet: case MosambiStage.Developing: col = new Color(0.35f, 0.65f, 0.2f); break;
                            case MosambiStage.Mature: col = new Color(0.9f, 0.85f, 0.2f); break;
                            default: col = new Color(0.3f, 0.3f, 0.28f); break;
                        }
                    }
                    GUI.DrawTexture(cr, Styles.Tex(col));
                    if (GUI.Button(cr, GUIContent.none, GUIStyle.none)) { OpenTreeInspector(false, i); gm.Trees.SelectedMosambi = i; gm.Trees.SelectedPalm = -1; }
                }
            }

            GUILayout.Space(14);
            scroll = GUILayout.BeginScrollView(scroll);
            var o = gm.Farm.Current;
            if (treeTabPalm)
            {
                GUILayout.Label("Avg health " + o.palmHealth.ToString("0") + "% · water " + Pct(o.palmMoisture) + " · " + o.ripeBunches + " ripe bunches", Styles.Label);
                GUILayout.Label("Harvest ripe FFB every 7-10 days: over-ripe bunches lose oil and rot after 20 days. Hire workers for block harvests.", Styles.Small);
            }
            else
            {
                GUILayout.Label("Avg health " + o.mosHealth.ToString("0") + "% · water " + Pct(o.mosMoisture) + " · " + o.mosMature + " trees ready", Styles.Label);
                GUILayout.Label("Bahar: stop irrigating for 3-4 weeks inside a bahar window (" + MosambiSystem.BaharWindow(SimCalendar.DayOfYear(sim.Day)) + " now), then irrigate heavily to trigger flowering.", Styles.Small);
            }
            GUILayout.Label("Fertilize whole block (from store)", Styles.Header);
            GUILayout.BeginHorizontal();
            foreach (var f in Agronomy.FertilizerIds)
            {
                string id = f;
                var def = sim.Config.Item(id);
                if (LButton(def.name + "\n(" + sim.Inventory.Count(id).ToString("0") + " kg)", true, 52)) { ClosePanel(); gm.Farm.FertilizeBlock(treeTabPalm, id); }
            }
            GUILayout.EndHorizontal();
            GUILayout.Label("Plant protection", Styles.Header);
            GUILayout.BeginHorizontal();
            foreach (var s in new[] { "insecticide", "fungicide" })
            {
                string id = s;
                if (LButton("Spray " + sim.Config.Item(id).name + " (" + sim.Inventory.Count(id).ToString("0.#") + " L)", true, 44)) { ClosePanel(); gm.Farm.SprayBlock(treeTabPalm, id); }
            }
            GUILayout.EndHorizontal();
            if (LButton("Hire workers for this block…", true, 40)) { panel = UIPanel.Labour; hireBlock = treeTabPalm ? 1 : 0; }

            GUILayout.Label("Needs attention", Styles.Header);
            var worst = new List<int>();
            int n = treeTabPalm ? sim.State.palms.Count : sim.State.mosambi.Count;
            for (int i = 0; i < n; i++) worst.Add(i);
            if (treeTabPalm) worst.Sort((a, b) => sim.State.palms[a].health.CompareTo(sim.State.palms[b].health));
            else worst.Sort((a, b) => sim.State.mosambi[a].health.CompareTo(sim.State.mosambi[b].health));
            for (int k = 0; k < Mathf.Min(6, worst.Count); k++)
            {
                int i = worst[k];
                string label = treeTabPalm ? sim.State.palms[i].id + " · health " + sim.State.palms[i].health.ToString("0") + "% · water " + Pct(sim.State.palms[i].moisture)
                                           : sim.State.mosambi[i].id + " · health " + sim.State.mosambi[i].health.ToString("0") + "% · " + sim.Mosambi.StageLabel(sim.State.mosambi[i]);
                if (LButton(label, true, 34)) OpenTreeInspector(treeTabPalm, i);
            }
            GUILayout.EndScrollView();
            GUILayout.EndHorizontal();
        }

        // ------------------------------------------------------------------ Irrigation
        void DrawIrrigation()
        {
            var st = sim.State;
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.Label("Three-phase power: " + (st.powerOn ? "<color=#88ff88>ON</color>" : "<color=#ff8866>CUT</color>") + "   ·   Canal: " + (st.canalFlowing ? "flowing" : "closed") +
                "   ·   ET₀ today " + sim.Weather.Et0Today().ToString("0.0") + " mm", Styles.Label);
            GUILayout.Label("Pump controls are at the pump houses — this screen mirrors them. Timers run every day.", Styles.Small);
            foreach (var p in st.pumps)
            {
                var spec = sim.Irrigation.Spec(p.borewellId);
                GUILayout.BeginVertical(Styles.Box);
                GUILayout.Label("<b>" + spec.name + "</b>  ·  " + GameManager.Instance.Irrigation.PanelStatus(p.borewellId), Styles.Label);
                GUILayout.BeginHorizontal();
                if (!p.broken && LButton(p.on ? "Switch OFF" : "Switch ON", true, 40, p.on ? Styles.Danger : Styles.Primary, 130)) sim.Irrigation.SetPump(p.borewellId, !p.on);
                if (p.broken && LButton("Call mechanic " + SimMath.Rupees(sim.Config.economy.pumpRepairCost), sim.Economy.CanAfford(sim.Config.economy.pumpRepairCost), 40, Styles.Danger, 240))
                { ClosePanel(); GameManager.Instance.Player.BeginAction("Mechanic repairing", 3f, 180, 0f, () => sim.Irrigation.Repair(p.borewellId)); }
                if (LButton(p.scheduleEnabled ? "Timer ON" : "Timer OFF", true, 40, p.scheduleEnabled ? Styles.TabOn : Styles.Button, 110)) { p.scheduleEnabled = !p.scheduleEnabled; sim.MarkChanged(); }
                GUILayout.Label("Start", Styles.Small, GUILayout.Width(40));
                if (LButton("-", true, 40, null, 36)) p.scheduleStartHour = (p.scheduleStartHour + 23) % 24;
                GUILayout.Label(p.scheduleStartHour.ToString("00") + ":00", Styles.Bold, GUILayout.Width(52));
                if (LButton("+", true, 40, null, 36)) p.scheduleStartHour = (p.scheduleStartHour + 1) % 24;
                GUILayout.Label("Stop", Styles.Small, GUILayout.Width(40));
                if (LButton("-", true, 40, null, 36)) p.scheduleEndHour = (p.scheduleEndHour + 23) % 24;
                GUILayout.Label(p.scheduleEndHour.ToString("00") + ":00", Styles.Bold, GUILayout.Width(52));
                if (LButton("+", true, 40, null, 36)) p.scheduleEndHour = (p.scheduleEndHour + 1) % 24;
                GUILayout.EndHorizontal();
                GUILayout.Label("Borewell yield this month " + sim.Irrigation.YieldLpm(p).ToString("0") + " L/min (" + (p.yieldFactor * 100f).ToString("0") + "% of normal) · total run " + p.runHoursTotal.ToString("0") + " h", Styles.Small);
                GUILayout.EndVertical();
            }
            GUILayout.Label("Drip zones & valves", Styles.Header);
            foreach (var z in st.zones)
            {
                GUILayout.BeginHorizontal(Styles.Box);
                GUILayout.Label("<b>" + z.name + "</b>\nSource: " + (z.sourceId == IrrigationSystem.Canal ? "canal" : sim.Irrigation.Spec(z.sourceId).name) +
                    (z.enterprise != Enterprise.LeasedLand ? " · daily need ≈ " + (sim.Irrigation.ZoneDemandLitres(z) / 1000f).ToString("0.0") + " kL" : ""), Styles.Small);
                if (LButton(z.valveOpen ? "Valve OPEN" : "Valve closed", true, 40, z.valveOpen ? Styles.Primary : Styles.Button, 140)) sim.Irrigation.ToggleValve(z.id);
                if (z.enterprise == Enterprise.Mosambi && LButton(z.sourceId == IrrigationSystem.Canal ? "Use borewell" : "Use canal", true, 40, null, 130)) sim.Irrigation.ToggleSource(z.id);
                GUILayout.EndHorizontal();
            }
            GUILayout.Label("Leased-plot field gates are opened at each plot (canal side).", Styles.Small);
            GUILayout.EndScrollView();
        }

        // ------------------------------------------------------------------ Labour
        void DrawLabour()
        {
            var st = sim.State;
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.Label("Daily wage " + SimMath.Rupees(sim.Labour.CurrentWage(false)) + " · supervisor " + SimMath.Rupees(sim.Labour.CurrentWage(true)) +
                (sim.Labour.IsPeakSeason ? " · <color=#ffcc66>peak season</color>" : "") + (sim.Labour.Shortage ? " · <color=#ff8866>labour shortage</color>" : "") +
                " · available today: " + sim.Labour.AvailableToday, Styles.Label);
            GUILayout.Label("Workers arrive at 8 AM, take lunch at 1 PM and leave at 5 PM. Wages are paid each evening. They use fertilizer and pesticide from your store.", Styles.Small);
            GUILayout.BeginVertical(Styles.Box);
            GUILayout.Label("Hire", Styles.Header);
            WorkerTask[] tasks = { WorkerTask.HarvestMosambi, WorkerTask.HarvestPalm, WorkerTask.Weeding, WorkerTask.Fertilize, WorkerTask.Spray };
            GUILayout.BeginHorizontal();
            for (int i = 0; i < tasks.Length; i++) if (LButton(LabourSystem.TaskName(tasks[i]), true, 40, hireTask == i ? Styles.TabOn : Styles.Button)) hireTask = i;
            GUILayout.EndHorizontal();
            WorkerTask task = tasks[Mathf.Clamp(hireTask, 0, tasks.Length - 1)];
            Enterprise block = task == WorkerTask.HarvestMosambi ? Enterprise.Mosambi : (task == WorkerTask.HarvestPalm ? Enterprise.OilPalm : (hireBlock == 1 ? Enterprise.OilPalm : Enterprise.Mosambi));
            GUILayout.BeginHorizontal();
            bool blockChoice = task != WorkerTask.HarvestMosambi && task != WorkerTask.HarvestPalm;
            if (LButton("Mosambi block", blockChoice, 38, block == Enterprise.Mosambi ? Styles.TabOn : Styles.Button)) hireBlock = 0;
            if (LButton("Oil palm block", blockChoice, 38, block == Enterprise.OilPalm ? Styles.TabOn : Styles.Button)) hireBlock = 1;
            foreach (int d in new[] { 1, 3, 7, 15 }) if (LButton(d + (d == 1 ? " day" : " days"), true, 38, hireDays == d ? Styles.TabOn : Styles.Button)) hireDays = d;
            if (LButton("Supervisor", true, 38, hireSupervisor ? Styles.TabOn : Styles.Button)) hireSupervisor = !hireSupervisor;
            GUILayout.EndHorizontal();
            float wage = sim.Labour.CurrentWage(hireSupervisor);
            if (LButton("Hire " + (hireSupervisor ? "supervisor (+20% crew output)" : LabourSystem.TaskName(task)) + " · " + SimMath.Rupees(wage) + "/day × " + hireDays + " = " + SimMath.Rupees(wage * hireDays), sim.Labour.AvailableToday > 0, 46, Styles.Primary))
            {
                var w = sim.Labour.Hire(task, block, hireDays, hireSupervisor);
                if (w != null) Toast("Hired " + w.name + ".", 1);
            }
            GUILayout.EndVertical();

            GUILayout.Label("Crew (" + st.workers.Count + ")", Styles.Header);
            if (st.workers.Count == 0) GUILayout.Label("No workers hired.", Styles.Small);
            Worker dismiss = null;
            for (int i = 0; i < st.workers.Count; i++)
            {
                var w = st.workers[i];
                GUILayout.BeginHorizontal(Styles.Box);
                GUILayout.Label("<b>" + w.name + "</b>" + (w.supervisor ? " (supervisor)" : " · " + LabourSystem.TaskName(w.task) + " · " + (w.block == Enterprise.OilPalm ? "oil palm" : "mosambi")) +
                    "\n" + w.status + " · trees today " + w.treesDoneToday + " · " + w.contractDaysLeft + " day(s) left · " + SimMath.Rupees(w.wage) + "/day", Styles.Small);
                if (!w.supervisor && LButton("Reassign", true, 38, null, 110))
                {
                    var next = tasks[(System.Array.IndexOf(tasks, w.task) + 1) % tasks.Length];
                    sim.Labour.Reassign(w, next, next == WorkerTask.HarvestPalm ? Enterprise.OilPalm : (next == WorkerTask.HarvestMosambi ? Enterprise.Mosambi : w.block));
                }
                if (LButton("Dismiss", true, 38, Styles.Danger, 100)) dismiss = w;
                GUILayout.EndHorizontal();
            }
            if (dismiss != null) sim.Labour.Dismiss(dismiss);
            GUILayout.EndScrollView();
        }

        // ------------------------------------------------------------------ Inventory
        void DrawInventory()
        {
            scroll = GUILayout.BeginScrollView(scroll);
            var cats = new[] { ItemCategory.Produce, ItemCategory.Fertilizer, ItemCategory.Pesticide, ItemCategory.Seed, ItemCategory.Fuel, ItemCategory.Household };
            string[] names = { "Produce (crop store)", "Fertilizers", "Pesticides", "Seeds", "Fuel", "Household" };
            for (int c = 0; c < cats.Length; c++)
            {
                GUILayout.Label(names[c], Styles.Header);
                bool any = false;
                foreach (var it in sim.Config.items)
                {
                    if (it.category != cats[c]) continue;
                    float q = sim.Inventory.Count(it.id);
                    if (q < 0.01f && cats[c] == ItemCategory.Produce) continue;
                    any = true;
                    GUILayout.BeginHorizontal();
                    GUILayout.Label(it.name, Styles.Label, GUILayout.Width(280));
                    GUILayout.Label(q.ToString(q < 10 ? "0.##" : "0") + " " + it.unit, Styles.Bold, GUILayout.Width(140));
                    if (cats[c] == ItemCategory.Produce) GUILayout.Label("≈ " + SimMath.Rupees(q * sim.Market.Price(it.id, BestBuyer(it.id))) + " at market", Styles.Small);
                    else GUILayout.Label(it.description ?? "", Styles.Small);
                    GUILayout.EndHorizontal();
                }
                if (!any) GUILayout.Label("—", Styles.Small);
            }
            GUILayout.Label("Buy inputs at the village fertilizer shop and kirana store; sell produce at the markets or call the farm-gate trader from the produce store.", Styles.Small);
            GUILayout.EndScrollView();
        }

        static BuyerType BestBuyer(string itemId)
        {
            if (itemId.StartsWith("mosambi") || itemId == "tomato") return BuyerType.FruitMarket;
            if (itemId.StartsWith("ffb")) return BuyerType.OilPalmCentre;
            return BuyerType.MarketYard;
        }

        // ------------------------------------------------------------------ Market
        void DrawMarket()
        {
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.BeginHorizontal();
            GUILayout.Label("<b>Produce</b>", Styles.Label, GUILayout.Width(240));
            GUILayout.Label("<b>Market</b>", Styles.Label, GUILayout.Width(140));
            GUILayout.Label("<b>Farm gate</b>", Styles.Label, GUILayout.Width(140));
            GUILayout.Label("<b>Trend</b>", Styles.Label, GUILayout.Width(90));
            GUILayout.Label("<b>In store</b>", Styles.Label);
            GUILayout.EndHorizontal();
            foreach (var it in sim.Config.items)
            {
                if (it.category != ItemCategory.Produce) continue;
                var b = BestBuyer(it.id);
                float t = sim.Market.TrendPercent(it.id);
                GUILayout.BeginHorizontal();
                GUILayout.Label(it.name, Styles.Label, GUILayout.Width(240));
                GUILayout.Label(SimMath.Rupees(sim.Market.Price(it.id, b)) + "/" + it.unit, Styles.Label, GUILayout.Width(140));
                GUILayout.Label(MarketSystem.Accepts(BuyerType.FarmGateTrader, it.id) ? SimMath.Rupees(sim.Market.Price(it.id, BuyerType.FarmGateTrader)) : "—", Styles.Label, GUILayout.Width(140));
                GUILayout.Label((t >= 0 ? "<color=#88ff88>▲ " : "<color=#ff8866>▼ ") + Mathf.Abs(t).ToString("0") + "%</color>", Styles.Label, GUILayout.Width(90));
                GUILayout.Label(SimMath.Kg(sim.Inventory.Count(it.id)), Styles.Label);
                GUILayout.EndHorizontal();
            }
            GUILayout.Space(10);
            GUILayout.Label("Fruit market charges " + (sim.Config.economy.commissionAgentRate * 100f).ToString("0") + "% commission. Hired transport costs " + SimMath.Rupees(sim.Config.economy.fruitTransportPerKg) + "/kg — haul it yourself with the tractor + trailer to save it. The farm-gate trader collects at the farm at a " + (sim.Config.economy.farmGateDiscount * 100f).ToString("0") + "% discount. Selling big lots depresses the local price for a while.", Styles.Small);
            if (LButton("Call farm-gate trader now", true, 44, Styles.Primary)) OpenSell(BuyerType.FarmGateTrader);
            GUILayout.EndScrollView();
        }

        // ------------------------------------------------------------------ Finance
        void DrawFinance()
        {
            var gm = GameManager.Instance;
            GUILayout.BeginHorizontal();
            string[] ranges = { "Last 30 days", "This year", "All time" };
            for (int i = 0; i < 3; i++) if (LButton(ranges[i], true, 36, financeRange == i ? Styles.TabOn : Styles.Button)) financeRange = i;
            if (LButton("Bank & loans", true, 36, Styles.Primary)) panel = UIPanel.Bank;
            GUILayout.EndHorizontal();
            var rep = financeRange == 0 ? gm.Economy.LastDays(30) : (financeRange == 1 ? gm.Economy.ThisYear() : gm.Economy.AllTime());
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.BeginHorizontal();
            Stat("Gross revenue", SimMath.Rupees(rep.grossRevenue));
            Stat("Operating costs", SimMath.Rupees(rep.operatingExpenses));
            Stat("Net income", SimMath.Rupees(rep.NetIncome));
            Stat("Investments", SimMath.Rupees(rep.investments));
            Stat("ROI", rep.operatingExpenses + rep.investments > 0 ? (rep.Roi * 100).ToString("0") + "%" : "—");
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            GUILayout.BeginVertical(Styles.Box, GUILayout.Width(360));
            GUILayout.Label("By enterprise", Styles.Header);
            foreach (var e in new[] { Enterprise.Mosambi, Enterprise.OilPalm, Enterprise.LeasedLand, Enterprise.General, Enterprise.Household })
            {
                double rv, cs;
                rep.revenueByEnterprise.TryGetValue(e, out rv); rep.costByEnterprise.TryGetValue(e, out cs);
                GUILayout.Label(e + ": revenue " + SimMath.Rupees(rv) + " · costs " + SimMath.Rupees(cs) + " · <b>" + SimMath.Rupees(rep.EnterpriseProfit(e)) + "</b>", Styles.Small);
            }
            GUILayout.Label("By category", Styles.Header);
            foreach (var kv in rep.byCategory) GUILayout.Label(kv.Key + ": " + SimMath.Rupees(kv.Value), Styles.Small);
            GUILayout.EndVertical();

            GUILayout.BeginVertical(Styles.Box);
            GUILayout.Label("Monthly cash flow", Styles.Header);
            var flow = sim.Economy.MonthlyCashFlow(12);
            double max = 1;
            foreach (var f in flow) max = System.Math.Max(max, System.Math.Abs(f.Value));
            Rect cr = GUILayoutUtility.GetRect(300, 140, GUILayout.ExpandWidth(true));
            float bw = cr.width / Mathf.Max(1, flow.Count);
            GUI.DrawTexture(new Rect(cr.x, cr.y + cr.height * 0.5f, cr.width, 1), Styles.Tex(new Color(1, 1, 1, 0.3f)));
            for (int i = 0; i < flow.Count; i++)
            {
                float h = (float)(flow[i].Value / max) * (cr.height * 0.5f - 14);
                Rect b = h >= 0 ? new Rect(cr.x + i * bw + 3, cr.y + cr.height * 0.5f - h, bw - 6, h) : new Rect(cr.x + i * bw + 3, cr.y + cr.height * 0.5f, bw - 6, -h);
                GUI.DrawTexture(b, Styles.Tex(h >= 0 ? new Color(0.3f, 0.75f, 0.35f) : new Color(0.85f, 0.35f, 0.25f)));
                GUI.Label(new Rect(cr.x + i * bw, cr.yMax - 14, bw, 16), flow[i].Key, Styles.Small);
            }
            GUILayout.Label("Ledger", Styles.Header);
            foreach (var t in gm.Economy.Recent(40))
                GUILayout.Label(SimCalendar.FormatDate(t.day) + "  " + (t.amount >= 0 ? "<color=#88ff88>" : "<color=#ffaa88>") + SimMath.Rupees(t.amount) + "</color>  " + t.category + " – " + t.memo, Styles.Small);
            GUILayout.EndVertical();
            GUILayout.EndHorizontal();
            GUILayout.EndScrollView();
        }

        void DrawBank()
        {
            var st = sim.State;
            bool atBank = Vector3.Distance(GameManager.Instance.Player.transform.position, GameManager.Instance.World.bank.position) < 12f;
            GUILayout.Label("Account balance " + SimMath.Rupees(st.cash) + " · KCC crop loan outstanding " + SimMath.Rupees(st.loanOutstanding) + " of " + SimMath.Rupees(sim.Economy.LoanLimit) + " limit", Styles.Label);
            GUILayout.Label("Interest " + (sim.Config.economy.loanInterestRate * 100f).ToString("0") + "% p.a., accrues daily. Renewal due " + SimCalendar.FormatDate(st.nextLoanDueDay) + "; overdue loans attract 2% penal interest.", Styles.Small);
            if (!atBank) GUILayout.Label("<color=#ffcc66>Visit Grameena Bank in the village to draw or repay.</color>", Styles.Label);
            GUILayout.Label("Draw loan", Styles.Header);
            GUILayout.BeginHorizontal();
            foreach (var amt in new[] { 25000, 50000, 100000, 200000 })
                if (LButton("+" + SimMath.Rupees(amt), atBank && st.loanOutstanding + amt <= sim.Economy.LoanLimit, 44)) sim.Economy.Borrow(amt);
            GUILayout.EndHorizontal();
            GUILayout.Label("Repay", Styles.Header);
            GUILayout.BeginHorizontal();
            foreach (var amt in new[] { 25000, 50000, 100000 })
                if (LButton("-" + SimMath.Rupees(amt), atBank && st.loanOutstanding > 1 && sim.Economy.CanAfford(System.Math.Min(amt, st.loanOutstanding)), 44)) sim.Economy.Repay(amt);
            if (LButton("Repay all", atBank && st.loanOutstanding > 1 && sim.Economy.CanAfford(st.loanOutstanding), 44, Styles.Primary)) sim.Economy.Repay(st.loanOutstanding);
            GUILayout.EndHorizontal();
            if (LButton("Back to accounts", true, 40)) panel = UIPanel.Finance;
        }

        // ------------------------------------------------------------------ Machinery
        void DrawMachinery()
        {
            var gm = GameManager.Instance;
            bool atDealer = Vector3.Distance(gm.Player.transform.position, gm.World.dealership.position) < 16f;
            var t = sim.State.tractor;
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.BeginVertical(Styles.Box);
            GUILayout.Label("<b>Your tractor</b> · fuel " + t.fuel.ToString("0") + "/" + t.fuelCapacity.ToString("0") + " L · condition " + t.condition.ToString("0") + "% · " + t.engineHours.ToString("0") + " engine hours · " + (string.IsNullOrEmpty(t.hitched) ? "no implement" : t.hitched + " hitched"), Styles.Label);
            GUILayout.Label("Service it at Sri Sai Repair Works; buy diesel at the fuel station or keep cans in the store (refuel at the shed drum).", Styles.Small);
            if (LButton("Show tractor on map", true, 36, null, 220)) { ClosePanel(); gm.Cam.FocusAerial(gm.Tractor.transform.position, 60f); }
            GUILayout.EndVertical();
            if (!atDealer) GUILayout.Label("<color=#ffcc66>Visit Kisan Tractors in the village to buy machinery.</color>", Styles.Label);
            foreach (var m in sim.Config.machines)
            {
                bool owned = sim.State.ownedMachines.Contains(m.id);
                GUILayout.BeginHorizontal(Styles.Box);
                GUILayout.Label("<b>" + m.name + "</b> · " + SimMath.Rupees(m.price) + "\n" + m.description, Styles.Small);
                if (owned) GUILayout.Label("Owned", Styles.Bold, GUILayout.Width(110));
                else if (LButton("Buy", atDealer && sim.Economy.CanAfford(m.price) && (m.id != "sprayer" || sim.State.progress.stage >= 2), 44, Styles.Primary, 110)) gm.Market.BuyMachine(m.id);
                GUILayout.EndHorizontal();
            }
            GUILayout.EndScrollView();
        }

        // ------------------------------------------------------------------ Home
        void DrawHome()
        {
            var gm = GameManager.Instance;
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.Label("Furniture", Styles.Header);
            foreach (var f in BuildingManager.Catalog)
            {
                GUILayout.BeginHorizontal(Styles.Box);
                GUILayout.Label("<b>" + f.name + "</b> · " + SimMath.Rupees(f.price) + "\n" + f.desc, Styles.Small);
                if (gm.Buildings.Owns(f.id)) GUILayout.Label("In the house", Styles.Bold, GUILayout.Width(120));
                else if (LButton("Buy", sim.Economy.CanAfford(f.price), 44, Styles.Primary, 110)) gm.Buildings.BuyFurniture(f.id);
                GUILayout.EndHorizontal();
            }
            GUILayout.Label("Interior paint (" + SimMath.Rupees(BuildingManager.PaintCost) + ", painters take a day)", Styles.Header);
            GUILayout.BeginHorizontal();
            for (int i = 0; i < BuildingManager.PaintNames.Length; i++)
            {
                Rect sw = GUILayoutUtility.GetRect(120, 70, GUILayout.Width(120));
                GUI.DrawTexture(new Rect(sw.x, sw.y, sw.width, 34), Styles.Tex(BuildingManager.PaintColors[i]));
                bool current = sim.State.wallPaint == i;
                if (GUI.Button(new Rect(sw.x, sw.y + 36, sw.width, 34), current ? "Current" : BuildingManager.PaintNames[i], current ? Styles.TabOn : Styles.Button) && !current)
                { ClosePanel(); gm.Buildings.Paint(i); }
            }
            GUILayout.EndHorizontal();
            GUILayout.Label("Family life: sleep in the bedroom, cook in the kitchen (groceries from the kirana store), change clothes at the wardrobe, relax on the swing.", Styles.Small);
            GUILayout.EndScrollView();
        }

        // ------------------------------------------------------------------ Weather
        void DrawWeather()
        {
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.BeginHorizontal();
            foreach (var d in sim.State.forecast)
            {
                GUILayout.BeginVertical(Styles.Box, GUILayout.Width(132));
                GUILayout.Label(SimCalendar.DayNames[SimCalendar.Weekday(d.day)] + " " + SimCalendar.DayOfMonth(d.day), Styles.Bold);
                GUILayout.Label(d.condition, Styles.Label);
                GUILayout.Label(d.tMax.ToString("0") + "° / " + d.tMin.ToString("0") + "°", Styles.Big);
                GUILayout.Label("Rain " + d.rainMm.ToString("0") + " mm\nHumidity " + d.humidity.ToString("0") + "%\nWind " + d.windKph.ToString("0") + " km/h" + (d.storm ? "\n<color=#ff8866>Thunderstorm</color>" : "") + (d.heatwave ? "\n<color=#ffaa55>Heatwave</color>" : ""), Styles.Small);
                GUILayout.EndVertical();
            }
            GUILayout.EndHorizontal();
            GUILayout.Label("Season rainfall so far: " + sim.State.seasonRainMm.ToString("0") + " mm · Reference evapotranspiration today: " + sim.Weather.Et0Today().ToString("0.0") + " mm" + (sim.State.droughtDaysLeft > 0 ? " · <color=#ff8866>DROUGHT</color>" : ""), Styles.Label);
            GUILayout.Label("Telangana seasons: Summer (Mar–May) is hot and dry — borewells drop. South-west monsoon (Jun–Sep) brings most rain and canal water (Aug–Nov). Rabi canal water runs on alternate weeks (Dec–Mar).", Styles.Small);
            GUILayout.EndScrollView();
        }

        void DrawGoals()
        {
            var p = sim.State.progress;
            GUILayout.Label("Stage " + p.stage + ": " + ProgressionSystem.StageNames[Mathf.Clamp(p.stage, 1, 5)], Styles.Big);
            foreach (var g in sim.Progression.CurrentGoals())
            {
                GUILayout.Label((g.Done ? "✔ " : "• ") + g.text + "  (" + Mathf.Clamp(g.progress * 100f, 0, 100).ToString("0") + "%)", Styles.Label);
                LBar(g.progress, g.Done ? new Color(0.3f, 0.8f, 0.3f) : new Color(0.9f, 0.7f, 0.2f));
            }
            GUILayout.Space(10);
            GUILayout.Label("Lifetime: mosambi " + SimMath.Kg(p.mosambiKgHarvested) + " · FFB " + SimMath.Kg(p.ffbKgHarvested) + " · sales " + SimMath.Rupees(p.totalSales) + " · field crops " + p.fieldCropsHarvested + " · workers hired " + p.workersHired, Styles.Small);
        }

        void DrawJournal()
        {
            scroll = GUILayout.BeginScrollView(scroll);
            var j = sim.State.journal;
            for (int i = j.Count - 1; i >= 0 && i >= j.Count - 120; i--)
            {
                var e = j[i];
                string col = e.severity == 1 ? "#99ee99" : (e.severity == 2 ? "#ffcc66" : (e.severity == 3 ? "#ff8877" : "#dddddd"));
                GUILayout.Label("<color=#aaaaaa>" + SimCalendar.FormatDate(e.day) + " " + (e.minute / 60).ToString("00") + ":" + (e.minute % 60).ToString("00") + "</color>  <color=" + col + ">" + e.text + "</color>", Styles.Small);
            }
            GUILayout.EndScrollView();
        }

        void DrawSaveLoad()
        {
            var sl = GameManager.Instance.SaveLoad;
            int load = -1;
            for (int s = 0; s < SaveLoadManager.SlotCount; s++)
            {
                var h = sl.Header(s);
                GUILayout.BeginHorizontal(Styles.Box);
                GUILayout.Label("<b>" + sl.SlotName(s) + "</b>\n" + (h == null ? "Empty" : h.farmName + " · " + SimCalendar.FormatDate(h.day) + " · " + SimMath.Rupees(h.cash) + " · saved " + h.savedAt), Styles.Small);
                if (s != SaveLoadManager.AutoSlot && LButton("Save here", true, 44, Styles.Primary, 130)) { if (sl.Save(s)) Toast("Saved to " + sl.SlotName(s) + ".", 1); }
                if (LButton("Load", h != null, 44, null, 110)) load = s;
                GUILayout.EndHorizontal();
            }
            if (load >= 0) { panel = UIPanel.None; sl.Load(load); }
            GUILayout.Label("The game also autosaves every few minutes, when you sleep and when the app is paused.", Styles.Small);
        }

        void DrawSettings()
        {
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.Label("Graphics quality", Styles.Header);
            GUILayout.BeginHorizontal();
            string[] q = { "Low (battery)", "Medium", "High" };
            for (int i = 0; i < 3; i++) if (LButton(q[i], true, 40, GameSettings.Quality == i ? Styles.TabOn : Styles.Button)) { GameSettings.Quality = i; GameSettings.Apply(); GameSettings.Save(); }
            GUILayout.EndHorizontal();
            GUILayout.Label("Volume " + (GameSettings.MasterVolume * 100f).ToString("0") + "%", Styles.Label);
            float v = GUILayout.HorizontalSlider(GameSettings.MasterVolume, 0f, 1f, GUILayout.Height(30));
            GUILayout.Label("Camera sensitivity " + GameSettings.LookSensitivity.ToString("0.0"), Styles.Label);
            float s = GUILayout.HorizontalSlider(GameSettings.LookSensitivity, 0.3f, 2.5f, GUILayout.Height(30));
            GUILayout.Label("Interface size " + (GameSettings.UiScale * 100f).ToString("0") + "%", Styles.Label);
            float u = GUILayout.HorizontalSlider(GameSettings.UiScale, 0.75f, 1.4f, GUILayout.Height(30));
            if (v != GameSettings.MasterVolume || s != GameSettings.LookSensitivity || u != GameSettings.UiScale)
            { GameSettings.MasterVolume = v; GameSettings.LookSensitivity = s; GameSettings.UiScale = u; GameSettings.Save(); }
            if (LButton(GameSettings.ShowFps ? "Hide FPS counter" : "Show FPS counter", true, 40, null, 240)) { GameSettings.ShowFps = !GameSettings.ShowFps; GameSettings.Save(); }
            GUILayout.Label("Controls: left half of the screen = joystick, drag right half = look, pinch = zoom, buttons on the right = actions. Keyboard: WASD move, mouse right-drag look, E interact, F tractor, R rotavator, Space brake, C camera, M map, Tab menu.", Styles.Small);
            GUILayout.EndScrollView();
        }
    }
}
