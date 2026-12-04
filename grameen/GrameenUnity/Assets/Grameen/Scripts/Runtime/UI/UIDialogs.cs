using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Main menu, tree/plot inspectors, the sell screen and shops.</summary>
    public partial class UIManager
    {
        int menuPage; // 0 main, 1 new game, 2 load, 3 settings
        readonly Dictionary<string, float> sellQty = new Dictionary<string, float>();

        // ------------------------------------------------------------------ Main menu
        void DrawMainMenu()
        {
            var gm = GameManager.Instance;
            BlockAll();
            // Darken the left side so the title reads over the fly-over.
            GUI.DrawTexture(new Rect(0, 0, 520, H), Styles.Tex(new Color(0, 0, 0, 0.55f)));
            GUILayout.BeginArea(new Rect(44, 40, 440, H - 80));
            var title = new GUIStyle(Styles.Title) { fontSize = 54 };
            GUILayout.Label("GRAMEEN", title);
            GUILayout.Label("The Farm Life Simulator", Styles.Header);
            GUILayout.Label("<i>Build Your Land. Grow Your Legacy.</i>", Styles.Label);
            GUILayout.Space(26);
            var sl = gm.SaveLoad;
            System.Action after = null; // run after EndArea so GUILayout stays balanced
            switch (menuPage)
            {
                case 0:
                    {
                        var auto = sl.Header(SaveLoadManager.AutoSlot);
                        if (auto != null && LButton("Continue\n<size=13>" + auto.farmName + " · " + SimCalendar.FormatDate(auto.day) + "</size>", true, 62, Styles.Primary)) after = () => sl.Load(SaveLoadManager.AutoSlot);
                        if (LButton("New farm", true, 52, auto == null ? Styles.Primary : Styles.Button)) menuPage = 1;
                        if (LButton("Load game", true, 52)) menuPage = 2;
                        if (LButton("Settings", true, 52)) menuPage = 3;
                        if (!Application.isEditor && LButton("Quit", true, 52, Styles.Danger)) Application.Quit();
                        GUILayout.FlexibleSpace();
                        GUILayout.Label("A family farm near Mahabubnagar, Telangana: 10 acres of oil palm on black soil, 3 acres of mosambi on red soil and 6 acres of leased canal land.", Styles.Small);
                        break;
                    }
                case 1:
                    GUILayout.Label("Name your farm", Styles.Header);
                    newFarmName = GUILayout.TextField(newFarmName ?? "", 28, GUILayout.Height(44));
                    GUILayout.Label("You start on 5 January 2026 with " + SimMath.Rupees(sim.Config.economy.startingCash) + " in the bank and a " + SimMath.Rupees(sim.Config.economy.startingLoan) + " crop loan. Mosambi trees are 4 years old, oil palms 3 years.", Styles.Small);
                    if (sl.Exists(SaveLoadManager.AutoSlot)) GUILayout.Label("<color=#ffcc66>Starting a new farm replaces the autosave (manual slots are kept).</color>", Styles.Small);
                    if (LButton("Start farming", !string.IsNullOrEmpty(newFarmName), 56, Styles.Primary)) { menuPage = 0; string n = newFarmName.Trim(); after = () => gm.StartNewGame(n); }
                    if (LButton("Back", true, 44)) menuPage = 0;
                    break;
                case 2:
                    for (int s = 0; s < SaveLoadManager.SlotCount; s++)
                    {
                        var h = sl.Header(s);
                        if (LButton(sl.SlotName(s) + "\n<size=13>" + (h == null ? "Empty" : h.farmName + " · " + SimCalendar.FormatDate(h.day) + " · " + h.savedAt) + "</size>", h != null, 58)) { menuPage = 0; int slot = s; after = () => sl.Load(slot); }
                    }
                    if (LButton("Back", true, 44)) menuPage = 0;
                    break;
                case 3:
                    GUILayout.Label("Graphics quality", Styles.Label);
                    GUILayout.BeginHorizontal();
                    string[] q = { "Low", "Medium", "High" };
                    for (int i = 0; i < 3; i++) if (LButton(q[i], true, 40, GameSettings.Quality == i ? Styles.TabOn : Styles.Button)) { GameSettings.Quality = i; GameSettings.Apply(); GameSettings.Save(); }
                    GUILayout.EndHorizontal();
                    GUILayout.Label("Volume " + (GameSettings.MasterVolume * 100f).ToString("0") + "%", Styles.Label);
                    float v = GUILayout.HorizontalSlider(GameSettings.MasterVolume, 0f, 1f, GUILayout.Height(30));
                    GUILayout.Label("Interface size " + (GameSettings.UiScale * 100f).ToString("0") + "%", Styles.Label);
                    float u = GUILayout.HorizontalSlider(GameSettings.UiScale, 0.75f, 1.4f, GUILayout.Height(30));
                    if (v != GameSettings.MasterVolume || u != GameSettings.UiScale) { GameSettings.MasterVolume = v; GameSettings.UiScale = u; GameSettings.Save(); }
                    if (LButton("Back", true, 44)) menuPage = 0;
                    break;
            }
            GUILayout.EndArea();
            GUI.Label(new Rect(W - 260, H - 28, 250, 24), "Milestone 1 prototype", Styles.Small);
            if (after != null) after();
        }

        // ------------------------------------------------------------------ Dialog frame
        void DrawDialog()
        {
            float w = Mathf.Min(760f, W - 60f), h = Mathf.Min(620f, H - 40f);
            Rect r = new Rect(W * 0.5f - w * 0.5f, H * 0.5f - h * 0.5f, w, h);
            GUI.Box(r, GUIContent.none, Styles.Panel);
            if (GUI.Button(new Rect(r.xMax - 100, r.y + 8, 90, 38), "Close ✕", Styles.Primary)) { CloseDialog(); return; }
            GUILayout.BeginArea(new Rect(r.x + 16, r.y + 10, r.width - 32, r.height - 20));
            switch (shownDialog)
            {
                case Dialog.TreeInspector: DrawTreeInspector(); break;
                case Dialog.PlotInspector: DrawPlotInspector(); break;
                case Dialog.Sell: DrawSell(); break;
                case Dialog.Shop: DrawShop(); break;
            }
            GUILayout.EndArea();
        }

        bool PlayerNear(Vector3 p, float r)
        {
            Vector3 d = GameManager.Instance.Player.transform.position - p; d.y = 0;
            return d.sqrMagnitude < r * r && !GameManager.Instance.Player.InVehicle;
        }

        // ------------------------------------------------------------------ Tree inspector
        void DrawTreeInspector()
        {
            var gm = GameManager.Instance;
            if (inspectIndex < 0) return;
            Vector3 pos = gm.Trees.TreePosition(inspectPalm, inspectIndex);
            bool near = PlayerNear(pos, 5f);
            scroll = GUILayout.BeginScrollView(scroll);
            if (inspectPalm) PalmDetails(sim.State.palms[inspectIndex], near);
            else MosambiDetails(sim.State.mosambi[inspectIndex], near);
            GUILayout.Space(6);
            GUILayout.BeginHorizontal();
            if (LButton("Show on map", true, 40)) { dialog = Dialog.None; gm.Cam.FocusAerial(pos, 40f); }
            int count = inspectPalm ? sim.State.palms.Count : sim.State.mosambi.Count;
            if (LButton("◀ Previous", true, 40)) { inspectIndex = (inspectIndex + count - 1) % count; Select(); }
            if (LButton("Next ▶", true, 40)) { inspectIndex = (inspectIndex + 1) % count; Select(); }
            GUILayout.EndHorizontal();
            if (!near) GUILayout.Label("<color=#ffcc66>Walk to this tree to work on it, or hire workers for the whole block.</color>", Styles.Small);
            GUILayout.EndScrollView();
        }

        void Select()
        {
            var t = GameManager.Instance.Trees;
            t.SelectedPalm = inspectPalm ? inspectIndex : -1;
            t.SelectedMosambi = inspectPalm ? -1 : inspectIndex;
        }

        void Row(string label, string value)
        {
            GUILayout.BeginHorizontal();
            GUILayout.Label(label, Styles.Small, GUILayout.Width(190));
            GUILayout.Label(value, Styles.Label);
            GUILayout.EndHorizontal();
        }

        void Nutrients(float n, float p, float k, float m)
        {
            Row("Nutrients (N / P / K / micro)", Agronomy.NutrientLabel(n) + " / " + Agronomy.NutrientLabel(p) + " / " + Agronomy.NutrientLabel(k) + " / " + Agronomy.NutrientLabel(m));
        }

        void MosambiDetails(MosambiTree t, bool near)
        {
            var gm = GameManager.Instance;
            GUILayout.Label("Mosambi " + t.id + " – row " + (t.row + 1) + ", tree " + (t.col + 1), Styles.Title);
            Row("Age", Agronomy.AgeYears(t.ageDays).ToString("0.0") + " years");
            Row("Stage", sim.Mosambi.StageLabel(t) + (string.IsNullOrEmpty(t.baharLabel) ? "" : " · " + t.baharLabel + " bahar"));
            Row("Health", t.health.ToString("0") + "%"); LBar(t.health / 100f, HealthColor(t.health));
            Row("Soil water", Pct(t.moisture) + (t.moisture < 0.3f ? " – dry" : (t.moisture > 1.05f ? " – waterlogged" : ""))); LBar(t.moisture, WaterColor(t.moisture));
            if (sim.Mosambi.HasFruit(t))
                Row("Fruit", t.fruitCount + " fruits · " + t.fruitWeightG.ToString("0") + " g avg · quality " + (t.fruitQuality * 100f).ToString("0") + "% · ≈ " + SimMath.Kg(sim.Mosambi.ExpectedYieldKg(t)));
            else Row("Expected next crop", "≈ " + SimMath.Kg(sim.Mosambi.ExpectedYieldKg(t)));
            Nutrients(t.nitrogen, t.phosphorus, t.potassium, t.micro);
            Row("Weeds / pests", "weeds " + t.weeds.ToString("0") + "% · psylla " + t.psylla.ToString("0") + "% · canker " + t.canker.ToString("0") + "% · gummosis " + t.gummosis.ToString("0") + "%" + (t.protectedUntilDay >= sim.Day ? " · protected" : ""));
            Row("This season / lifetime", SimMath.Kg(t.seasonKg) + " / " + SimMath.Kg(t.lifetimeKg));
            foreach (var hrec in t.history) Row("  " + hrec.season, SimMath.Kg(hrec.kg) + " · grade A " + (hrec.gradeAShare * 100f).ToString("0") + "%");

            GUILayout.Label("Actions", Styles.Header);
            GUILayout.BeginHorizontal();
            if (LButton("Harvest", near && sim.Mosambi.CanHarvest(t), 44, Styles.Primary)) gm.Player.BeginAction("Harvesting", 3f, 30, 5f, () =>
            {
                var r = sim.Mosambi.Harvest(t);
                Toast("Picked " + r.fruits + " fruits: " + SimMath.Kg(r.Total) + " (A " + SimMath.Kg(r.kgA) + ")", 1);
            }, gm.Trees.TreePosition(false, inspectIndex));
            if (LButton("Water 60 L", near, 44)) gm.Player.BeginAction("Watering", 2f, 10, 1f, () => sim.Mosambi.Water(t, 60f));
            if (LButton("Weed", near && t.weeds > 5f, 44)) gm.Player.BeginAction("Weeding", 2f, 15, 3f, () => sim.Mosambi.Weed(t));
            GUILayout.EndHorizontal();
            GUILayout.BeginHorizontal();
            foreach (var f in Agronomy.FertilizerIds)
            {
                string id = f;
                Agronomy.Dose d; Agronomy.GetDose(id, false, t.ageDays, out d);
                if (LButton(sim.Config.Item(id).name + " " + d.label, near && sim.Inventory.Count(id) >= d.kg, 48)) gm.Player.BeginAction("Fertilizing", 1.5f, 5, 1f, () => Toast(sim.Mosambi.Fertilize(t, id), 0));
            }
            GUILayout.EndHorizontal();
            GUILayout.BeginHorizontal();
            foreach (var s in new[] { "insecticide", "fungicide" })
            {
                string id = s;
                if (LButton("Spray " + sim.Config.Item(id).name, near && sim.Inventory.Count(id) > 0.01f, 40)) gm.Player.BeginAction("Spraying", 2f, 10, 2f, () => Toast(sim.Mosambi.Spray(t, id), 0));
            }
            GUILayout.EndHorizontal();
        }

        void PalmDetails(OilPalm p, bool near)
        {
            var gm = GameManager.Instance;
            GUILayout.Label("Oil palm " + p.id + " – row " + (p.row + 1) + ", palm " + (p.col + 1), Styles.Title);
            Row("Age", Agronomy.AgeYears(p.ageDays).ToString("0.0") + " years");
            Row("Health", p.health.ToString("0") + "%"); LBar(p.health / 100f, HealthColor(p.health));
            Row("Soil water", Pct(p.moisture) + " · 90-day stress " + (p.stress90 * 100f).ToString("0") + "%"); LBar(p.moisture, WaterColor(p.moisture));
            Row("Bunches", p.ripeBunchDays.Count + " ripe · " + p.bunchAges.Count + " developing · next ≈ " + p.nextBunchWeightKg.ToString("0.0") + " kg");
            if (p.ripeBunchDays.Count > 0)
            {
                int oldest = 0; foreach (int d in p.ripeBunchDays) oldest = Mathf.Max(oldest, d);
                Row("Oldest ripe bunch", oldest + " days" + (oldest > OilPalmSystem.OptimalRipeDays ? " – losing oil, harvest now" : ""));
            }
            Row("Expected yield", SimMath.Kg(sim.Palms.ExpectedAnnualKg(p)) + " per year");
            Nutrients(p.nitrogen, p.phosphorus, p.potassium, p.micro);
            Row("Weeds / pests", "weeds " + p.weeds.ToString("0") + "% · rhinoceros beetle " + p.beetle.ToString("0") + "% · bud rot " + p.budRot.ToString("0") + "%");
            Row("This year / lifetime", SimMath.Kg(p.yearKg) + " / " + SimMath.Kg(p.lifetimeKg) + " · bunches lost " + p.bunchesLost);

            GUILayout.Label("Actions", Styles.Header);
            GUILayout.BeginHorizontal();
            if (LButton("Cut ripe bunches", near && p.ripeBunchDays.Count > 0, 44, Styles.Primary)) gm.Player.BeginAction("Cutting bunches", 2.5f, 12, 4f, () =>
            {
                var r = sim.Palms.Harvest(p);
                Toast("Cut " + r.bunches + " bunch(es): " + SimMath.Kg(r.Total) + " FFB", 1);
            }, gm.Trees.TreePosition(true, inspectIndex));
            if (LButton("Water 200 L", near, 44)) gm.Player.BeginAction("Watering", 2f, 15, 1.5f, () => sim.Palms.Water(p, 200f));
            if (LButton("Weed circle", near && p.weeds > 5f, 44)) gm.Player.BeginAction("Weeding", 2.5f, 20, 4f, () => sim.Palms.Weed(p));
            GUILayout.EndHorizontal();
            GUILayout.BeginHorizontal();
            foreach (var f in Agronomy.FertilizerIds)
            {
                string id = f;
                Agronomy.Dose d; Agronomy.GetDose(id, true, p.ageDays, out d);
                if (LButton(sim.Config.Item(id).name + " " + d.label, near && sim.Inventory.Count(id) >= d.kg, 48)) gm.Player.BeginAction("Fertilizing", 1.5f, 5, 1f, () => Toast(sim.Palms.Fertilize(p, id), 0));
            }
            GUILayout.EndHorizontal();
            GUILayout.BeginHorizontal();
            foreach (var s in new[] { "insecticide", "fungicide" })
            {
                string id = s;
                if (LButton("Spray " + sim.Config.Item(id).name, near && sim.Inventory.Count(id) > 0.01f, 40)) gm.Player.BeginAction("Spraying", 2f, 10, 2f, () => Toast(sim.Palms.Spray(p, id), 0));
            }
            GUILayout.EndHorizontal();
        }

        // ------------------------------------------------------------------ Plot inspector
        void DrawPlotInspector()
        {
            var p = inspectPlot;
            if (p == null) return;
            var gm = GameManager.Instance;
            var here = sim.Fields.PlotAt(gm.Player.transform.position.x, gm.Player.transform.position.z);
            bool near = here == p && !gm.Player.InVehicle;
            scroll = GUILayout.BeginScrollView(scroll);
            GUILayout.Label(p.name + " – leased, " + p.acres.ToString("0.#") + " acre", Styles.Title);
            Row("Status", sim.Fields.StageLabel(p));
            if (p.stage == PlotStage.Fallow || p.stage == PlotStage.Harvested) { Row("Ploughed", Pct(p.TilledFraction())); LBar(p.TilledFraction(), new Color(0.6f, 0.45f, 0.3f)); }
            Row("Soil water", Pct(p.moisture)); LBar(p.moisture, WaterColor(p.moisture));
            Row("Nitrogen / weeds / pests", p.nitrogen.ToString("0") + " / " + p.weeds.ToString("0") + "% / " + p.pest.ToString("0") + "%");
            Row("Canal gate", (p.canalGateOpen ? "open" : "closed") + " · canal " + (sim.State.canalFlowing ? "flowing" : "dry"));
            if (p.stage == PlotStage.Growing || p.stage == PlotStage.Ready)
            {
                Row("Crop health", p.health.ToString("0") + "%"); LBar(p.health / 100f, HealthColor(p.health));
                Row("Growth", Pct(p.growth)); LBar(p.growth, new Color(0.4f, 0.8f, 0.3f));
                Row("Expected yield", SimMath.Kg(sim.Fields.ExpectedYieldKg(p)));
            }
            foreach (var h in p.history) Row("  " + h.season, SimMath.Kg(h.kg));

            if (p.stage == PlotStage.Fallow || p.stage == PlotStage.Harvested)
            {
                GUILayout.Label("Prepare the land: hitch the rotavator at the implement shed and drive over the plot with it lowered, or hire a tractor operator.", Styles.Small);
                if (LButton("Hire tillage (" + SimMath.Rupees(sim.Config.economy.tillingServicePerAcre * p.acres) + ")", sim.Economy.CanAfford(sim.Config.economy.tillingServicePerAcre * p.acres), 44, Styles.Primary)) sim.Fields.HireTillage(p);
            }
            if (p.stage == PlotStage.Tilled)
            {
                GUILayout.Label("Sow a crop" + (near ? "" : " <color=#ffcc66>(stand on the plot to sow)</color>"), Styles.Header);
                foreach (var c in sim.Config.crops)
                {
                    string reason;
                    bool ok = sim.Fields.CanSow(p, c, out reason);
                    var seed = sim.Config.Item(c.seedItem);
                    GUILayout.BeginHorizontal(Styles.Box);
                    string months = "";
                    foreach (int m in c.sowingMonths) months += SimCalendar.MonthShort[m] + " ";
                    GUILayout.Label("<b>" + c.name + "</b> · " + c.durationDays + " days · ≈ " + SimMath.Kg(c.yieldPerAcreKg) + "/acre · sow " + months +
                        "\nSeed " + (c.seedPerAcre * p.acres).ToString("0.#") + " " + seed.unit + " (have " + sim.Inventory.Count(c.seedItem).ToString("0.#") + ")" + (ok ? "" : " · <color=#ffaa77>" + reason + "</color>"), Styles.Small);
                    string cid = c.id;
                    if (LButton("Sow", ok && near, 44, Styles.Primary, 90)) gm.Player.BeginAction("Sowing " + c.name, 4f, 180, 12f, () => sim.Fields.Sow(p, cid));
                    GUILayout.EndHorizontal();
                }
            }
            if (p.stage == PlotStage.Growing)
            {
                GUILayout.BeginHorizontal();
                if (LButton("Top-dress urea (50 kg)", near, 44)) gm.Player.BeginAction("Broadcasting urea", 3f, 45, 5f, () => Toast(sim.Fields.Fertilize(p), 0));
                if (LButton("Herbicide", near, 44)) gm.Player.BeginAction("Spraying", 3f, 60, 6f, () => Toast(sim.Fields.Weed(p), 0));
                if (LButton("Insecticide", near, 44)) gm.Player.BeginAction("Spraying", 3f, 60, 6f, () => Toast(sim.Fields.Spray(p), 0));
                GUILayout.EndHorizontal();
            }
            if (p.stage == PlotStage.Ready && LButton("Harvest (" + SimMath.Rupees(sim.Fields.HarvestCost(p)) + " crew/combine)", near && sim.Economy.CanAfford(sim.Fields.HarvestCost(p)), 48, Styles.Primary))
                gm.Player.BeginAction("Harvesting", 4f, 240, 10f, () => sim.Fields.Harvest(p));
            if (LButton(p.canalGateOpen ? "Close field gate" : "Open field gate", true, 40)) sim.Fields.ToggleGate(p);
            GUILayout.EndScrollView();
        }

        // ------------------------------------------------------------------ Sell
        void DrawSell()
        {
            var gm = GameManager.Instance;
            bool own = gm.Market.OwnTransportAt(sellBuyer);
            GUILayout.Label(MarketSystem.BuyerName(sellBuyer), Styles.Title);
            if (sellBuyer == BuyerType.FarmGateTrader) GUILayout.Label("The trader collects from your store at a discount — no transport or commission.", Styles.Small);
            else GUILayout.Label(own ? "<color=#88ff88>Your tractor and trailer are here – no transport charge.</color>" : "Hired transport: " + SimMath.Rupees(sim.Config.economy.fruitTransportPerKg) + "/kg (bring the tractor + trailer to save this).", Styles.Small);
            scroll = GUILayout.BeginScrollView(scroll);
            bool any = false;
            foreach (var it in sim.Config.items)
            {
                if (it.category != ItemCategory.Produce || !MarketSystem.Accepts(sellBuyer, it.id)) continue;
                float have = sim.Inventory.Count(it.id);
                if (have < 0.5f) continue;
                any = true;
                float frac;
                if (!sellQty.TryGetValue(it.id, out frac)) frac = 1f;
                float qty = Mathf.Round(have * frac);
                var q = sim.Market.Quote(it.id, qty, sellBuyer, own);
                GUILayout.BeginVertical(Styles.Box);
                GUILayout.Label("<b>" + it.name + "</b> · in store " + SimMath.Kg(have) + " · price " + SimMath.Rupees(sim.Market.Price(it.id, sellBuyer)) + "/" + it.unit, Styles.Label);
                GUILayout.BeginHorizontal();
                GUILayout.Label("Sell " + SimMath.Kg(qty), Styles.Small, GUILayout.Width(130));
                frac = GUILayout.HorizontalSlider(frac, 0f, 1f, GUILayout.Height(30));
                sellQty[it.id] = frac;
                GUILayout.EndHorizontal();
                GUILayout.BeginHorizontal();
                GUILayout.Label("Gross " + SimMath.Rupees(q.gross) + (q.commission > 0 ? " − commission " + SimMath.Rupees(q.commission) : "") + (q.transport > 0 ? " − transport " + SimMath.Rupees(q.transport) : "") + " = <b>" + SimMath.Rupees(q.Net) + "</b>", Styles.Label);
                string id = it.id;
                if (LButton("Sell", qty >= 1f, 44, Styles.Primary, 110))
                {
                    if (gm.Market.Sell(id, qty, sellBuyer)) sellQty.Remove(id);
                }
                GUILayout.EndHorizontal();
                GUILayout.EndVertical();
            }
            if (!any) GUILayout.Label("You have nothing in store that this buyer accepts.", Styles.Label);
            GUILayout.EndScrollView();
        }

        // ------------------------------------------------------------------ Shop
        void DrawShop()
        {
            GUILayout.Label(shopKind == ShopKind.Inputs ? "Fertilizers, pesticides & seeds" : "Laxmi Kirana Store", Styles.Title);
            GUILayout.Label("Cash " + SimMath.Rupees(sim.State.cash) + ". Purchases go straight to your store room.", Styles.Small);
            scroll = GUILayout.BeginScrollView(scroll);
            foreach (var it in sim.Config.items)
            {
                bool show = shopKind == ShopKind.Inputs
                    ? (it.category == ItemCategory.Fertilizer || it.category == ItemCategory.Pesticide || it.category == ItemCategory.Seed || it.category == ItemCategory.Fuel)
                    : it.category == ItemCategory.Household;
                if (!show || it.buyPrice <= 0) continue;
                GUILayout.BeginHorizontal(Styles.Box);
                GUILayout.Label("<b>" + it.name + "</b> · " + SimMath.Rupees(it.buyPrice) + "/" + it.unit + " · have " + sim.Inventory.Count(it.id).ToString("0.#") + "\n" + (it.description ?? ""), Styles.Small);
                string id = it.id;
                float pack = Mathf.Max(1f, it.packSize);
                foreach (int n in new[] { 1, 5 })
                {
                    float qty = pack * n;
                    if (LButton(qty.ToString("0.#") + " " + it.unit + "\n" + SimMath.Rupees(qty * it.buyPrice), sim.Economy.CanAfford(qty * it.buyPrice), 50, n == 1 ? Styles.Button : Styles.Primary, 130))
                    {
                        if (sim.Inventory.Buy(id, qty)) { GameManager.Instance.Audio.Cash(); Toast("Bought " + qty.ToString("0.#") + " " + it.unit + " " + it.name + ".", 1); }
                    }
                }
                GUILayout.EndHorizontal();
            }
            GUILayout.EndScrollView();
        }
    }
}
