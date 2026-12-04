using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Farm-wide overview: cached block summaries and alerts for the HUD and
    /// the farm office, plus the machinery parked in the implement shed (anything
    /// you buy at the dealership shows up here).</summary>
    public class FarmManager : MonoBehaviour
    {
        public struct Overview
        {
            public float mosHealth, mosMoisture, mosExpectedKg; public int mosMature, mosFlowering;
            public float palmHealth, palmMoisture, palmAnnualKg; public int ripeBunches, palmsWithRipe;
            public int plotsGrowing, plotsReady, workersPresent;
        }

        FarmSimulation sim;
        bool built;
        float timer;
        public Overview Current;
        public readonly List<KeyValuePair<string, int>> Alerts = new List<KeyValuePair<string, int>>(); // text, severity
        readonly Dictionary<string, GameObject> parked = new Dictionary<string, GameObject>();

        public void Bind(FarmSimulation s)
        {
            sim = s;
            if (!built) Build();
            timer = 0f;
            Refresh();
        }

        void Build()
        {
            built = true;
            var rack = GameManager.Instance.World.implementRack;
            if (rack == null) return;
            var orange = MaterialLibrary.Metal(new Color(0.9f, 0.45f, 0.08f));
            var dark = MaterialLibrary.Metal(new Color(0.18f, 0.18f, 0.2f));
            // Rotavator
            var rot = new GameObject("ParkedRotavator"); rot.transform.SetParent(rack, false);
            rot.transform.localPosition = new Vector3(-1.2f, -0.55f, 0f);
            ProcMesh.Make("Hood", rot.transform, ProcMesh.Box, orange, new Vector3(0, 0.25f, 0), new Vector3(1.9f, 0.35f, 0.7f));
            ProcMesh.Make("Rotor", rot.transform, ProcMesh.Cylinder(10), dark, new Vector3(-0.95f, 0.05f, 0), new Vector3(0.36f, 1.9f, 0.36f), Quaternion.Euler(0, 0, -90));
            parked["rotavator"] = rot;
            // Sprayer
            var spr = new GameObject("ParkedSprayer"); spr.transform.SetParent(rack, false);
            spr.transform.localPosition = new Vector3(1.4f, -0.55f, 0f);
            ProcMesh.Make("Tank", spr.transform, ProcMesh.Cylinder(12), MaterialLibrary.Flat(new Color(0.95f, 0.95f, 0.92f)), new Vector3(0, 0.1f, 0), new Vector3(0.8f, 0.9f, 0.8f));
            ProcMesh.Make("Boom", spr.transform, ProcMesh.Box, dark, new Vector3(0, 0.35f, -0.5f), new Vector3(2.6f, 0.06f, 0.06f));
            ProcMesh.Make("Frame", spr.transform, ProcMesh.Box, MaterialLibrary.Metal(new Color(0.2f, 0.45f, 0.75f)), new Vector3(0, 0.05f, 0), new Vector3(1f, 0.1f, 1f));
            parked["sprayer"] = spr;
            foreach (var g in parked.Values) g.SetActive(false);
        }

        void Update()
        {
            if (sim == null) return;
            timer -= Time.unscaledDeltaTime;
            if (timer <= 0f) { timer = 1f; Refresh(); }
        }

        void Refresh()
        {
            var st = sim.State;
            foreach (var kv in parked)
                kv.Value.SetActive(st.ownedMachines.Contains(kv.Key) && st.tractor.hitched != kv.Key);

            var o = new Overview();
            sim.Mosambi.Summary(out o.mosHealth, out o.mosMoisture, out o.mosMature, out o.mosFlowering, out o.mosExpectedKg);
            sim.Palms.Summary(out o.palmHealth, out o.palmMoisture, out o.ripeBunches, out o.palmsWithRipe, out o.palmAnnualKg);
            foreach (var p in st.plots) { if (p.stage == PlotStage.Growing) o.plotsGrowing++; if (p.stage == PlotStage.Ready) o.plotsReady++; }
            foreach (var w in st.workers) if (w.presentToday) o.workersPresent++;
            Current = o;

            Alerts.Clear();
            foreach (var p in st.pumps) if (p.broken) Alerts.Add(new KeyValuePair<string, int>(sim.Irrigation.Spec(p.borewellId).name + " motor failed", 3));
            if (!st.powerOn) Alerts.Add(new KeyValuePair<string, int>("Power cut – pumps stopped", 2));
            if (o.mosMoisture < 0.3f) Alerts.Add(new KeyValuePair<string, int>("Mosambi orchard is dry (" + (o.mosMoisture * 100f).ToString("0") + "%)", 2));
            if (o.palmMoisture < 0.35f) Alerts.Add(new KeyValuePair<string, int>("Oil palms need water (" + (o.palmMoisture * 100f).ToString("0") + "%)", 2));
            if (o.palmsWithRipe > 40) Alerts.Add(new KeyValuePair<string, int>(o.ripeBunches + " ripe FFB bunches waiting – harvest before they rot", 2));
            if (o.mosMature > 0) Alerts.Add(new KeyValuePair<string, int>(o.mosMature + " mosambi trees ready to pick", 1));
            if (o.plotsReady > 0) Alerts.Add(new KeyValuePair<string, int>(o.plotsReady + " leased plot(s) ready to harvest", 1));
            if (st.cash < 20000) Alerts.Add(new KeyValuePair<string, int>("Cash is low", 2));
            if (st.tractor.fuel < 8f) Alerts.Add(new KeyValuePair<string, int>("Tractor fuel low", 2));
            if (st.player.energy < 20f) Alerts.Add(new KeyValuePair<string, int>("You are exhausted – rest at home", 2));
            if (st.player.satiety < 20f) Alerts.Add(new KeyValuePair<string, int>("You are hungry – cook a meal", 2));
        }

        // ---------- bulk farm operations (done by the player with family help) ----------

        /// <summary>Applies one fertilizer to every tree in a block, consuming stock.
        /// Takes game time proportional to the number of trees.</summary>
        public void FertilizeBlock(bool palms, string itemId)
        {
            var gm = GameManager.Instance;
            float need = 0f;
            Agronomy.Dose d;
            if (palms) { foreach (var p in sim.State.palms) if (Agronomy.GetDose(itemId, true, p.ageDays, out d)) need += d.kg; }
            else foreach (var t in sim.State.mosambi) if (Agronomy.GetDose(itemId, false, t.ageDays, out d)) need += d.kg;
            float have = sim.Inventory.Count(itemId);
            if (have + 0.01f < need)
            {
                gm.UI.Toast("Need " + need.ToString("0") + " kg of " + sim.Config.Item(itemId).name + " for the whole block; you have " + have.ToString("0") + " kg.", 3);
                return;
            }
            int count = palms ? sim.State.palms.Count : sim.State.mosambi.Count;
            int minutes = Mathf.Clamp(count * 2, 60, 900);
            gm.Player.BeginAction("Applying " + sim.Config.Item(itemId).name, 4f, minutes, 25f, () =>
            {
                int done = 0;
                if (palms) foreach (var p in sim.State.palms) { if (Agronomy.GetDose(itemId, true, p.ageDays, out d) && sim.Inventory.Remove(itemId, d.kg)) { sim.Palms.ApplyDose(p, d); done++; } }
                else foreach (var t in sim.State.mosambi) { if (Agronomy.GetDose(itemId, false, t.ageDays, out d) && sim.Inventory.Remove(itemId, d.kg)) { sim.Mosambi.ApplyDose(t, d); done++; } }
                sim.Journal("Applied " + sim.Config.Item(itemId).name + " to " + done + (palms ? " oil palms." : " mosambi trees."), 1);
            });
        }

        public void SprayBlock(bool palms, string itemId)
        {
            var gm = GameManager.Instance;
            int count = palms ? sim.State.palms.Count : sim.State.mosambi.Count;
            float per = palms ? (itemId == "insecticide" ? OilPalmSystem.InsecticidePerPalm : OilPalmSystem.FungicidePerPalm)
                              : (itemId == "insecticide" ? MosambiSystem.InsecticidePerTree : MosambiSystem.FungicidePerTree);
            float need = per * count;
            if (sim.Inventory.Count(itemId) + 0.001f < need) { gm.UI.Toast("Need " + need.ToString("0.#") + " L of " + sim.Config.Item(itemId).name + ".", 3); return; }
            bool sprayer = sim.State.ownedMachines.Contains("sprayer");
            int minutes = Mathf.Clamp((int)(count * (sprayer ? 0.5f : 2f)), 45, 900);
            gm.Player.BeginAction("Spraying " + sim.Config.Item(itemId).name, 4f, minutes, sprayer ? 10f : 30f, () =>
            {
                sim.Inventory.Remove(itemId, need);
                if (palms) foreach (var p in sim.State.palms) sim.Palms.ApplySpray(p, itemId);
                else foreach (var t in sim.State.mosambi) sim.Mosambi.ApplySpray(t, itemId);
                sim.Journal("Sprayed the whole " + (palms ? "oil palm" : "mosambi") + " block with " + sim.Config.Item(itemId).name + ".", 1);
            });
        }
    }
}
