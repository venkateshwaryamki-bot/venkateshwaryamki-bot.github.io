using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Visuals and interactions for the six 1-acre leased plots: furrows appear
    /// where the rotavator passes, crops grow row by row, and the canal gates flood the plot.</summary>
    public class CropManager : MonoBehaviour
    {
        class PlotView
        {
            public Transform root;
            public Renderer[] tiles;
            public Renderer crop, weeds, water;
            public MeshFilter cropMF;
            public TextMesh label;
        }

        FarmSimulation sim;
        readonly List<PlotView> views = new List<PlotView>();
        readonly List<Interactable> gates = new List<Interactable>();
        bool dirty = true;
        float refresh;
        Material tilledMat, cropGreen, cropReady, weedMat, floodMat;
        readonly Dictionary<string, Material> cropMats = new Dictionary<string, Material>();

        public void Bind(FarmSimulation s)
        {
            if (sim != null) { sim.StateChanged -= MarkDirty; sim.DayStarted -= OnDay; }
            sim = s;
            sim.StateChanged += MarkDirty;
            sim.DayStarted += OnDay;
            if (views.Count != s.State.plots.Count) Build();
            dirty = true;
        }

        void MarkDirty() { dirty = true; }
        void OnDay(int d) { dirty = true; }

        void Build()
        {
            foreach (var v in views) if (v.root != null) Destroy(v.root.gameObject);
            views.Clear();
            tilledMat = MaterialLibrary.Get("furrows", Color.white, 0.05f, MaterialLibrary.Stripes("furrows", new Color(0.24f, 0.17f, 0.12f), new Color(0.36f, 0.26f, 0.18f), 8), new Vector2(4, 4));
            weedMat = MaterialLibrary.Leaf(new Color(0.45f, 0.52f, 0.22f));
            floodMat = MaterialLibrary.Get("flood", new Color(0.35f, 0.38f, 0.3f, 0.55f), 0.9f, null, null, true);
            cropReady = MaterialLibrary.Leaf(new Color(0.78f, 0.66f, 0.3f));
            var gw = GameManager.Instance.World;

            for (int i = 0; i < sim.State.plots.Count; i++)
            {
                var p = sim.State.plots[i];
                var v = new PlotView();
                v.root = new GameObject("Plot_" + p.id).transform;
                v.root.SetParent(transform, false);
                v.root.position = new Vector3(p.x, 0f, p.z);
                // Base soil (red-brown alluvial loam)
                var soil = ProcMesh.Make("Soil", v.root, ProcMesh.Quad, MaterialLibrary.Get("leasedsoil", Color.white, 0.04f, MaterialLibrary.Noise("leasedsoil", new Color(0.42f, 0.33f, 0.22f), new Color(0.56f, 0.45f, 0.3f), 18f), new Vector2(8, 8)),
                    new Vector3(p.sizeX * 0.5f, 0.035f, p.sizeZ * 0.5f), new Vector3(p.sizeX, 1f, p.sizeZ));
                soil.GetComponent<Renderer>().shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                // 8x8 tillage tiles
                int g = FieldSystem.TillGrid;
                v.tiles = new Renderer[g * g];
                float tx = p.sizeX / g, tz = p.sizeZ / g;
                for (int cz = 0; cz < g; cz++)
                    for (int cx = 0; cx < g; cx++)
                    {
                        var tile = ProcMesh.Make("Till", v.root, ProcMesh.Quad, tilledMat, new Vector3((cx + 0.5f) * tx, 0.045f, (cz + 0.5f) * tz), new Vector3(tx, 1f, tz));
                        var r = tile.GetComponent<Renderer>();
                        r.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                        r.enabled = false;
                        v.tiles[cz * g + cx] = r;
                    }
                // Crop rows (scaled vertically by growth)
                var crop = ProcMesh.Make("Crop", v.root, ProcMesh.CropRows("plotcrop", p.sizeX - 2f, p.sizeZ - 2f, 0.9f, 0.55f, 1f, 0.32f, 7), weedMat, new Vector3(1f, 0.04f, 1f), Vector3.one, null, false, Layers.Detail);
                v.crop = crop.GetComponent<Renderer>(); v.cropMF = crop.GetComponent<MeshFilter>();
                v.crop.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                var weeds = ProcMesh.Make("Weeds", v.root, ProcMesh.CropRows("plotweeds", p.sizeX - 2f, p.sizeZ - 2f, 3.1f, 2.3f, 0.4f, 0.3f, 13), weedMat, new Vector3(1f, 0.04f, 1f), Vector3.one, null, false, Layers.Detail);
                v.weeds = weeds.GetComponent<Renderer>();
                v.weeds.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                var water = ProcMesh.Make("Flood", v.root, ProcMesh.Quad, floodMat, new Vector3(p.sizeX * 0.5f, 0.09f, p.sizeZ * 0.5f), new Vector3(p.sizeX, 1f, p.sizeZ));
                v.water = water.GetComponent<Renderer>();
                v.water.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                // Field board
                var boardGo = new GameObject("Board");
                boardGo.transform.SetParent(v.root, false);
                boardGo.transform.localPosition = new Vector3(3f, 1.7f, -0.6f);
                boardGo.transform.localRotation = Quaternion.Euler(0, 180f, 0);
                ProcMesh.Make("BoardBg", boardGo.transform, ProcMesh.Box, MaterialLibrary.Flat(new Color(0.95f, 0.92f, 0.8f)), new Vector3(0, 0, 0.03f), new Vector3(2.6f, 0.9f, 0.04f));
                ProcMesh.Make("Post", v.root, ProcMesh.Box, MaterialLibrary.Wood, new Vector3(3f, 0.6f, -0.6f), new Vector3(0.1f, 1.2f, 0.1f));
                v.label = new GameObject("Text").AddComponent<TextMesh>();
                v.label.transform.SetParent(boardGo.transform, false);
                v.label.transform.localPosition = new Vector3(0, 0, -0.01f);
                v.label.font = WorldBuilder.SignFont();
                v.label.GetComponent<MeshRenderer>().sharedMaterial = v.label.font.material;
                v.label.characterSize = 0.05f; v.label.fontSize = 40;
                v.label.anchor = TextAnchor.MiddleCenter; v.label.alignment = TextAlignment.Center;
                v.label.color = new Color(0.15f, 0.1f, 0.05f);
                views.Add(v);

                // Canal gate interactable for this plot
                if (gw != null && i < gw.plotGates.Count)
                {
                    int idx = i;
                    var gate = gw.plotGates[i].gameObject.GetComponent<Interactable>();
                    if (gate == null) gate = gw.plotGates[i].gameObject.AddComponent<Interactable>();
                    gate.Setup("Field gate – " + p.name, a => GateActions(idx, a), () => GateSubtitle(idx), 2.8f);
                    gates.Add(gate);
                }
            }
        }

        string GateSubtitle(int i)
        {
            var p = sim.State.plots[i];
            return (p.canalGateOpen ? "OPEN" : "Closed") + " · Canal " + (sim.State.canalFlowing ? "flowing" : "dry") + " · Soil water " + (p.moisture * 100f).ToString("0") + "%";
        }

        void GateActions(int i, List<InteractionAction> a)
        {
            var p = sim.State.plots[i];
            a.Add(new InteractionAction(p.canalGateOpen ? "Close gate" : "Open gate", () =>
            {
                sim.Fields.ToggleGate(p);
                GameManager.Instance.UI.Toast(p.name + " gate " + (p.canalGateOpen ? "opened" : "closed") + (p.canalGateOpen && !sim.State.canalFlowing ? " – but the canal is dry today." : "."), 1);
            }));
        }

        Material CropMat(string cropId)
        {
            Material m;
            if (cropMats.TryGetValue(cropId, out m)) return m;
            Color c;
            switch (cropId)
            {
                case "paddy": c = new Color(0.36f, 0.6f, 0.2f); break;
                case "maize": c = new Color(0.3f, 0.5f, 0.17f); break;
                case "groundnut": c = new Color(0.28f, 0.46f, 0.16f); break;
                case "cotton": c = new Color(0.32f, 0.44f, 0.2f); break;
                case "chilli": c = new Color(0.22f, 0.42f, 0.15f); break;
                case "turmeric": c = new Color(0.34f, 0.56f, 0.24f); break;
                default: c = new Color(0.3f, 0.5f, 0.2f); break;
            }
            m = MaterialLibrary.Leaf(c);
            cropMats[cropId] = m;
            return m;
        }

        static float CropHeight(string cropId)
        {
            switch (cropId)
            {
                case "maize": return 2.1f;
                case "cotton": return 1.3f;
                case "paddy": return 0.9f;
                case "chilli": return 0.75f;
                case "turmeric": return 0.9f;
                case "tomato": return 0.8f;
                default: return 0.45f;
            }
        }

        void Update()
        {
            if (sim == null) return;
            refresh -= Time.deltaTime;
            if (!dirty || refresh > 0f) return;
            dirty = false; refresh = 0.3f;
            for (int i = 0; i < views.Count && i < sim.State.plots.Count; i++) Refresh(sim.State.plots[i], views[i]);
        }

        void Refresh(FieldPlot p, PlotView v)
        {
            bool showTill = p.stage == PlotStage.Fallow || p.stage == PlotStage.Tilled || p.stage == PlotStage.Harvested || (p.stage == PlotStage.Growing && p.growth < 0.15f);
            for (int i = 0; i < v.tiles.Length; i++) v.tiles[i].enabled = showTill ? p.tilled[i] : true;
            bool growing = p.stage == PlotStage.Growing || p.stage == PlotStage.Ready;
            v.crop.enabled = growing && p.growth > 0.02f;
            if (v.crop.enabled)
            {
                float h = CropHeight(p.cropId) * Mathf.Lerp(0.1f, 1f, Mathf.Clamp01(p.growth));
                v.crop.transform.localScale = new Vector3(1f, h, 1f);
                Material m = p.stage == PlotStage.Ready || (p.growth > 0.85f && p.cropId == "paddy") ? cropReady : CropMat(p.cropId);
                if (p.health < 50f) m = MaterialLibrary.Leaf(new Color(0.55f, 0.5f, 0.25f));
                v.crop.sharedMaterial = m;
            }
            v.weeds.enabled = p.weeds > 35f && p.stage != PlotStage.Tilled;
            v.weeds.transform.localScale = new Vector3(1f, Mathf.Lerp(0.4f, 1.5f, p.weeds / 100f), 1f);
            v.water.enabled = p.canalGateOpen && sim.State.canalFlowing || p.moisture > 1.02f;
            var crop = sim.Config.Crop(p.cropId);
            v.label.text = p.name + "\n" + sim.Fields.StageLabel(p) + (crop != null && p.stage == PlotStage.Growing ? "" : "");
        }

        /// <summary>Called by the tractor's rotavator for each tine position.</summary>
        public void TillAt(Vector3 world)
        {
            if (sim == null) return;
            var p = sim.Fields.PlotAt(world.x, world.z);
            if (p == null) return;
            sim.Fields.MarkTilled(p, world.x - p.x, world.z - p.z);
        }

        public IInteractionTarget PlotTargetAt(Vector3 world)
        {
            if (sim == null) return null;
            var p = sim.Fields.PlotAt(world.x, world.z);
            return p == null ? null : new PlotTarget(sim, p);
        }

        public Vector3 PlotCentre(FieldPlot p) { return new Vector3(p.x + p.sizeX * 0.5f, 0f, p.z + p.sizeZ * 0.5f); }
    }

    /// <summary>Actions available while standing on a leased plot.</summary>
    public class PlotTarget : IInteractionTarget
    {
        readonly FarmSimulation sim; readonly FieldPlot p;
        public PlotTarget(FarmSimulation s, FieldPlot plot) { sim = s; p = plot; }
        public string Title { get { return p.name + " (leased, " + p.acres.ToString("0.#") + " acre)"; } }
        public string Subtitle
        {
            get
            {
                return sim.Fields.StageLabel(p) + " · Water " + (p.moisture * 100f).ToString("0") + "% · Weeds " + p.weeds.ToString("0") + "%" +
                    (p.stage == PlotStage.Growing ? " · Health " + p.health.ToString("0") + "%" : "");
            }
        }
        public Vector3 Position { get { return GameManager.Instance.Player.transform.position; } }

        public void GetActions(List<InteractionAction> a)
        {
            var gm = GameManager.Instance;
            var cfg = sim.Config;
            a.Add(new InteractionAction("Inspect", () => gm.UI.OpenPlotInspector(p)));
            switch (p.stage)
            {
                case PlotStage.Fallow:
                case PlotStage.Harvested:
                    a.Add(new InteractionAction("Hire tillage (" + SimMath.Rupees(cfg.economy.tillingServicePerAcre * p.acres) + ")", () =>
                    {
                        if (sim.Fields.HireTillage(p)) gm.UI.Toast(p.name + " ploughed by a hired operator.", 1);
                        else gm.UI.Toast("Not enough cash.", 3);
                    }, sim.Economy.CanAfford(cfg.economy.tillingServicePerAcre * p.acres)));
                    break;
                case PlotStage.Tilled:
                    a.Add(new InteractionAction("Sow crop…", () => gm.UI.OpenPlotInspector(p)));
                    break;
                case PlotStage.Growing:
                    if (p.weeds > 25f) a.Add(new InteractionAction("Spray herbicide", () => gm.Player.BeginAction("Spraying", 3f, 60, 6f, () => gm.UI.Toast(sim.Fields.Weed(p), 0))));
                    a.Add(new InteractionAction("Top-dress urea", () => gm.Player.BeginAction("Broadcasting urea", 3f, 45, 5f, () => gm.UI.Toast(sim.Fields.Fertilize(p), 0))));
                    if (p.pest > 15f) a.Add(new InteractionAction("Spray insecticide", () => gm.Player.BeginAction("Spraying", 3f, 60, 6f, () => gm.UI.Toast(sim.Fields.Spray(p), 0))));
                    break;
                case PlotStage.Ready:
                    a.Add(new InteractionAction("Harvest (" + SimMath.Rupees(sim.Fields.HarvestCost(p)) + ")", () => gm.Player.BeginAction("Harvesting", 4f, 240, 10f, () =>
                    {
                        if (!sim.Fields.Harvest(p)) gm.UI.Toast("Not enough cash to pay the harvest crew.", 3);
                    }), sim.Economy.CanAfford(sim.Fields.HarvestCost(p))));
                    break;
            }
        }
    }
}
