using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>The two farm store rooms. Their contents are drawn as real stacks of
    /// fertilizer sacks, fruit crates and FFB heaps that grow and shrink with the
    /// simulated inventory.</summary>
    public class InventoryManager : MonoBehaviour
    {
        FarmSimulation sim;
        bool built, dirty = true;
        Transform sackRoot, crateRoot;
        readonly List<GameObject> sacks = new List<GameObject>();
        readonly List<GameObject> crates = new List<GameObject>();
        readonly List<GameObject> ffb = new List<GameObject>();
        GameObject grainHeap;

        public void Bind(FarmSimulation s)
        {
            if (sim != null) sim.StateChanged -= MarkDirty;
            sim = s;
            sim.StateChanged += MarkDirty;
            if (!built) Build();
            dirty = true;
        }

        void MarkDirty() { dirty = true; }

        void Build()
        {
            built = true;
            var w = GameManager.Instance.World;
            if (w.fertStoreDoor != null)
                w.fertStoreDoor.gameObject.AddComponent<Interactable>().Setup("Input store", a =>
                {
                    a.Add(new InteractionAction("View inventory", () => GameManager.Instance.UI.OpenPanel(UIPanel.Inventory)));
                    a.Add(new InteractionAction("Fertilize trees…", () => GameManager.Instance.UI.OpenPanel(UIPanel.Trees)));
                }, () => InputSummary(), 2.6f);
            if (w.cropStoreDoor != null)
                w.cropStoreDoor.gameObject.AddComponent<Interactable>().Setup("Produce store", a =>
                {
                    a.Add(new InteractionAction("View inventory", () => GameManager.Instance.UI.OpenPanel(UIPanel.Inventory)));
                    a.Add(new InteractionAction("Call farm-gate trader", () => GameManager.Instance.UI.OpenSell(BuyerType.FarmGateTrader)));
                }, () => ProduceSummary(), 2.6f);

            var sackMat = MaterialLibrary.Fabric(new Color(0.88f, 0.86f, 0.78f));
            var dapMat = MaterialLibrary.Fabric(new Color(0.75f, 0.85f, 0.95f));
            var crateMat = MaterialLibrary.Get("crate", Color.white, 0.1f, MaterialLibrary.Stripes("crate", new Color(0.2f, 0.45f, 0.75f), new Color(0.12f, 0.3f, 0.55f), 6), Vector2.one);
            var fruitMat = MaterialLibrary.Get("fruit_ripe", new Color(0.72f, 0.75f, 0.2f), 0.55f);
            var ffbMat = MaterialLibrary.Get("bunch_ripe", new Color(0.85f, 0.25f, 0.06f), 0.45f);
            if (w.fertStoreInside != null)
            {
                sackRoot = w.fertStoreInside;
                for (int i = 0; i < 24; i++)
                {
                    int layer = i / 8, k = i % 8;
                    var s = ProcMesh.Make("Sack", sackRoot, ProcMesh.Lumpy(i % 4), i % 3 == 1 ? dapMat : sackMat,
                        new Vector3(-2.6f + (k % 4) * 0.75f, 0.17f + layer * 0.3f, -1.4f + (k / 4) * 0.55f), new Vector3(0.7f, 0.3f, 0.5f), null, false, Layers.Props);
                    s.SetActive(false);
                    sacks.Add(s);
                }
            }
            if (w.cropStoreInside != null)
            {
                crateRoot = w.cropStoreInside;
                for (int i = 0; i < 30; i++)
                {
                    int layer = i / 10, k = i % 10;
                    var c = ProcMesh.Make("Crate", crateRoot, ProcMesh.Box, crateMat, new Vector3(-2.8f + (k % 5) * 0.62f, 0.15f + layer * 0.32f, -1.6f + (k / 5) * 0.45f), new Vector3(0.58f, 0.3f, 0.4f), null, false, Layers.Props);
                    ProcMesh.Make("Fruit", c.transform, ProcMesh.Scatter("cratefruit", 12, 0.5f, 0.12f, 0.3f, 0.5f, 3), fruitMat, new Vector3(0, 0.25f, 0), new Vector3(0.9f, 0.8f, 0.9f), null, false, Layers.Detail);
                    c.SetActive(false);
                    crates.Add(c);
                }
                for (int i = 0; i < 12; i++)
                {
                    var b = ProcMesh.Make("FFB", crateRoot, ProcMesh.Lumpy(i % 5), ffbMat, new Vector3(1.3f + (i % 4) * 0.5f, 0.2f + (i / 8) * 0.3f, 0.6f + ((i / 4) % 2) * 0.5f), new Vector3(0.55f, 0.42f, 0.55f), null, false, Layers.Props);
                    b.SetActive(false);
                    ffb.Add(b);
                }
                grainHeap = ProcMesh.Make("GrainHeap", crateRoot, ProcMesh.Cone(16), MaterialLibrary.Fabric(new Color(0.8f, 0.68f, 0.4f)), new Vector3(1.8f, 0f, -1.4f), new Vector3(1.6f, 0.9f, 1.6f), null, false, Layers.Props);
                grainHeap.SetActive(false);
            }
        }

        string InputSummary()
        {
            return "Urea " + sim.Inventory.Count("urea").ToString("0") + " kg · DAP " + sim.Inventory.Count("dap").ToString("0") + " kg · MOP " + sim.Inventory.Count("mop").ToString("0") +
                " kg · Diesel " + sim.Inventory.Count("diesel").ToString("0") + " L";
        }

        string ProduceSummary()
        {
            float mos = sim.Inventory.Count("mosambi_a") + sim.Inventory.Count("mosambi_b") + sim.Inventory.Count("mosambi_c");
            float f = sim.Inventory.Count("ffb") + sim.Inventory.Count("ffb_low");
            return "Mosambi " + SimMath.Kg(mos) + " · FFB " + SimMath.Kg(f) + " · Total produce " + SimMath.Kg(sim.Inventory.TotalProduceKg());
        }

        void Update()
        {
            if (!dirty || sim == null || !built) return;
            dirty = false;
            float fert = 0f;
            foreach (var id in Agronomy.FertilizerIds) fert += sim.Inventory.Count(id);
            int nSacks = Mathf.Min(sacks.Count, Mathf.CeilToInt(fert / 50f));
            for (int i = 0; i < sacks.Count; i++) sacks[i].SetActive(i < nSacks);
            float mos = sim.Inventory.Count("mosambi_a") + sim.Inventory.Count("mosambi_b") + sim.Inventory.Count("mosambi_c");
            int nCrates = Mathf.Min(crates.Count, Mathf.CeilToInt(mos / 25f));
            for (int i = 0; i < crates.Count; i++) crates[i].SetActive(i < nCrates);
            float f = sim.Inventory.Count("ffb") + sim.Inventory.Count("ffb_low");
            int nFfb = Mathf.Min(ffb.Count, Mathf.CeilToInt(f / 18f));
            for (int i = 0; i < ffb.Count; i++) ffb[i].SetActive(i < nFfb);
            float grain = 0f;
            foreach (var c in sim.Config.crops) grain += sim.Inventory.Count(c.produceItem);
            if (grainHeap != null)
            {
                grainHeap.SetActive(grain > 1f);
                float s = Mathf.Clamp(Mathf.Pow(grain / 1000f, 0.33f), 0.4f, 2.2f);
                grainHeap.transform.localScale = new Vector3(1.6f * s, 0.9f * s, 1.6f * s);
            }
        }

        /// <summary>Produce items, ordered for the sale screens.</summary>
        public List<ItemDef> ProduceItems()
        {
            var l = new List<ItemDef>();
            foreach (var it in sim.Config.items) if (it.category == ItemCategory.Produce) l.Add(it);
            return l;
        }
    }
}
