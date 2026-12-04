using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>3D views for all 300 mosambi trees and 570 oil palms. Each view mirrors
    /// its simulated tree: canopy colour = health, visible fruit/flowers/bunches,
    /// wet or dry basin, weeds. Provides spatial lookup and the tree interactions.</summary>
    public class TreeManager : MonoBehaviour
    {
        class MosambiView { public Transform root, canopy; public Renderer canopyR, fruitR, flowerR, basinR, weedR; public MeshFilter fruitMF; }
        class PalmView { public Transform root, crown; public Renderer crownR, ripeR, greenR, basinR, weedR; public MeshFilter ripeMF, greenMF; }

        FarmSimulation sim;
        readonly List<MosambiView> mos = new List<MosambiView>();
        readonly List<PalmView> palms = new List<PalmView>();
        readonly Dictionary<long, List<int>> grid = new Dictionary<long, List<int>>(); // index >= 0 mosambi, < 0 palm (~index)
        Transform root, marker;
        bool dirty = true;
        float refreshCooldown;
        Material[] canopyMats, palmMats, basinMats;
        Material fruitGreen, fruitRipe, fruitOver, flowerMat, ripeBunchMat, greenBunchMat, weedMat;
        Mesh[] fruitMeshes, ripeBunchMeshes, greenBunchMeshes;
        Mesh flowerMesh, weedMesh;
        public int SelectedMosambi = -1, SelectedPalm = -1;
        const float Cell = 8f;

        public void Bind(FarmSimulation s)
        {
            if (sim != null) { sim.DayStarted -= OnDay; sim.StateChanged -= OnChanged; }
            sim = s;
            sim.DayStarted += OnDay;
            sim.StateChanged += OnChanged;
            if (root == null || mos.Count != s.State.mosambi.Count || palms.Count != s.State.palms.Count) Build();
            dirty = true;
            SelectedMosambi = SelectedPalm = -1;
        }

        void OnDay(int d) { dirty = true; }
        void OnChanged() { dirty = true; }

        void CreateAssets()
        {
            if (canopyMats != null) return;
            Color[] cc = { new Color(0.12f, 0.36f, 0.1f), new Color(0.2f, 0.42f, 0.12f), new Color(0.38f, 0.48f, 0.14f), new Color(0.55f, 0.52f, 0.18f), new Color(0.6f, 0.45f, 0.2f), new Color(0.45f, 0.33f, 0.2f) };
            canopyMats = new Material[cc.Length];
            for (int i = 0; i < cc.Length; i++) canopyMats[i] = MaterialLibrary.Leaf(cc[i]);
            Color[] pc = { new Color(0.16f, 0.4f, 0.13f), new Color(0.24f, 0.45f, 0.15f), new Color(0.42f, 0.5f, 0.18f), new Color(0.58f, 0.54f, 0.22f), new Color(0.62f, 0.48f, 0.25f), new Color(0.5f, 0.38f, 0.22f) };
            palmMats = new Material[pc.Length];
            for (int i = 0; i < pc.Length; i++) palmMats[i] = MaterialLibrary.Get("palmleaf" + i, pc[i], 0.3f);
            Color[] bc = { new Color(0.78f, 0.62f, 0.45f), new Color(0.6f, 0.42f, 0.28f), new Color(0.38f, 0.25f, 0.16f), new Color(0.22f, 0.17f, 0.13f) };
            basinMats = new Material[bc.Length];
            for (int i = 0; i < bc.Length; i++) basinMats[i] = MaterialLibrary.Get("basin" + i, bc[i], i == 3 ? 0.5f : 0.05f);
            fruitGreen = MaterialLibrary.Get("fruit_green", new Color(0.35f, 0.55f, 0.15f), 0.5f);
            fruitRipe = MaterialLibrary.Get("fruit_ripe", new Color(0.72f, 0.75f, 0.2f), 0.55f);
            fruitOver = MaterialLibrary.Get("fruit_over", new Color(0.92f, 0.75f, 0.15f), 0.4f);
            flowerMat = MaterialLibrary.Get("citrus_flower", new Color(0.98f, 0.97f, 0.92f), 0.2f);
            ripeBunchMat = MaterialLibrary.Get("bunch_ripe", new Color(0.85f, 0.25f, 0.06f), 0.45f);
            greenBunchMat = MaterialLibrary.Get("bunch_green", new Color(0.15f, 0.08f, 0.08f), 0.4f);
            weedMat = MaterialLibrary.Leaf(new Color(0.42f, 0.5f, 0.2f));
            fruitMeshes = new[] { ProcMesh.Scatter("fruit8", 8, 1f, 0.07f, -0.3f, 0.6f, 1), ProcMesh.Scatter("fruit20", 20, 1f, 0.07f, -0.4f, 0.7f, 2), ProcMesh.Scatter("fruit40", 40, 1f, 0.07f, -0.5f, 0.75f, 3) };
            flowerMesh = ProcMesh.Scatter("flowers", 70, 1f, 0.045f, -0.2f, 0.95f, 4);
            ripeBunchMeshes = new Mesh[5]; greenBunchMeshes = new Mesh[5];
            for (int i = 1; i < 5; i++)
            {
                ripeBunchMeshes[i] = ProcMesh.Scatter("rbunch" + i, i, 0.55f, 0.28f, -0.2f, 0.3f, 10 + i, 0.6f);
                greenBunchMeshes[i] = ProcMesh.Scatter("gbunch" + i, i, 0.5f, 0.22f, -0.3f, 0.2f, 20 + i, 0.6f);
            }
            weedMesh = ProcMesh.CropRows("weeds", 2.4f, 2.4f, 0.6f, 0.6f, 0.35f, 0.12f, 9);
        }

        void Build()
        {
            CreateAssets();
            if (root != null) Destroy(root.gameObject);
            mos.Clear(); palms.Clear(); grid.Clear();
            root = new GameObject("Trees").transform;
            root.SetParent(transform, false);
            var trunks = new StaticBatch();
            var st = sim.State;

            for (int i = 0; i < st.mosambi.Count; i++)
            {
                var t = st.mosambi[i];
                var v = new MosambiView();
                v.root = new GameObject(t.id).transform;
                v.root.SetParent(root, false);
                v.root.localPosition = new Vector3(t.x, 0, t.z);
                v.root.localRotation = Quaternion.Euler(0, (i * 73) % 360, 0);
                Vector3 p = v.root.localPosition;
                trunks.Cylinder(MaterialLibrary.Bark, p, 0.11f, 0.08f, 0.9f, 7);
                v.canopy = ProcMesh.Make("Canopy", v.root, ProcMesh.Lumpy(i % 5), canopyMats[0], Vector3.up * 1.6f, Vector3.one * 2.4f, null, false, Layers.Props).transform;
                v.canopyR = v.canopy.GetComponent<Renderer>();
                var fruit = ProcMesh.Make("Fruit", v.canopy, fruitMeshes[0], fruitGreen, Vector3.zero, Vector3.one * 0.52f, null, false, Layers.Detail);
                v.fruitR = fruit.GetComponent<Renderer>(); v.fruitMF = fruit.GetComponent<MeshFilter>();
                v.fruitR.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                v.flowerR = ProcMesh.Make("Flowers", v.canopy, flowerMesh, flowerMat, Vector3.zero, Vector3.one * 0.51f, null, false, Layers.Detail).GetComponent<Renderer>();
                v.flowerR.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                v.basinR = ProcMesh.Make("Basin", v.root, ProcMesh.Disc, basinMats[1], Vector3.up * 0.045f, new Vector3(2.4f, 1f, 2.4f), null, false, Layers.Detail).GetComponent<Renderer>();
                v.basinR.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                v.weedR = ProcMesh.Make("Weeds", v.root, weedMesh, weedMat, new Vector3(-1.2f, 0.03f, -1.2f), Vector3.one, null, false, Layers.Detail).GetComponent<Renderer>();
                v.weedR.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                var col = v.root.gameObject.AddComponent<CapsuleCollider>();
                col.center = new Vector3(0, 0.8f, 0); col.radius = 0.15f; col.height = 1.6f;
                mos.Add(v);
                AddToGrid(t.x, t.z, i);
            }

            for (int i = 0; i < st.palms.Count; i++)
            {
                var p = st.palms[i];
                var v = new PalmView();
                v.root = new GameObject(p.id).transform;
                v.root.SetParent(root, false);
                v.root.localPosition = new Vector3(p.x, 0, p.z);
                v.root.localRotation = Quaternion.Euler(0, (i * 137) % 360, 0);
                float age = Agronomy.AgeYears(p.ageDays);
                float trunkH = Mathf.Clamp(0.3f + (age - 2f) * 0.45f, 0.4f, 8f);
                float girth = Mathf.Clamp(0.35f + age * 0.05f, 0.35f, 0.55f);
                trunks.Cylinder(MaterialLibrary.PalmTrunk, v.root.localPosition, girth, girth * 0.85f, trunkH + 0.4f, 8);
                v.crown = ProcMesh.Make("Crown", v.root, ProcMesh.PalmCrown(26, 3.4f, i % 6), palmMats[0], Vector3.up * trunkH, Vector3.one * Mathf.Clamp(0.75f + age * 0.1f, 0.8f, 1.6f), null, false, Layers.Props).transform;
                v.crownR = v.crown.GetComponent<Renderer>();
                var ripe = ProcMesh.Make("RipeBunches", v.root, ripeBunchMeshes[1], ripeBunchMat, Vector3.up * (trunkH + 0.1f), Vector3.one, null, false, Layers.Detail);
                v.ripeR = ripe.GetComponent<Renderer>(); v.ripeMF = ripe.GetComponent<MeshFilter>();
                var green = ProcMesh.Make("GreenBunches", v.root, greenBunchMeshes[1], greenBunchMat, Vector3.up * (trunkH + 0.2f), Vector3.one, Quaternion.Euler(0, 90, 0), false, Layers.Detail);
                v.greenR = green.GetComponent<Renderer>(); v.greenMF = green.GetComponent<MeshFilter>();
                v.basinR = ProcMesh.Make("Basin", v.root, ProcMesh.Disc, basinMats[1], Vector3.up * 0.045f, new Vector3(4f, 1f, 4f), null, false, Layers.Detail).GetComponent<Renderer>();
                v.basinR.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                v.weedR = ProcMesh.Make("Weeds", v.root, weedMesh, weedMat, new Vector3(-1.2f, 0.03f, 0.6f), new Vector3(1.4f, 1.2f, 1.4f), null, false, Layers.Detail).GetComponent<Renderer>();
                var col = v.root.gameObject.AddComponent<CapsuleCollider>();
                col.center = new Vector3(0, 0.8f, 0); col.radius = girth; col.height = 1.6f;
                palms.Add(v);
                AddToGrid(p.x, p.z, ~i);
            }
            trunks.Finish(root, "Trunks");

            marker = ProcMesh.Make("SelectionRing", transform, ProcMesh.Ring, MaterialLibrary.Get("ring", new Color(1f, 0.85f, 0.1f), 0.2f), Vector3.zero, Vector3.one).transform;
            marker.gameObject.SetActive(false);
        }

        static long Key(int cx, int cz) { return ((long)cx << 32) ^ (uint)cz; }

        void AddToGrid(float x, float z, int idx)
        {
            long k = Key(Mathf.FloorToInt(x / Cell), Mathf.FloorToInt(z / Cell));
            List<int> l;
            if (!grid.TryGetValue(k, out l)) { l = new List<int>(); grid[k] = l; }
            l.Add(idx);
        }

        /// <summary>Nearest tree index (>=0 mosambi, &lt;0 = ~palmIndex) within maxDist, or int.MinValue.</summary>
        public int Nearest(Vector3 p, float maxDist)
        {
            int best = int.MinValue; float bestD = maxDist * maxDist;
            int cx = Mathf.FloorToInt(p.x / Cell), cz = Mathf.FloorToInt(p.z / Cell);
            for (int dx = -1; dx <= 1; dx++)
                for (int dz = -1; dz <= 1; dz++)
                {
                    List<int> l;
                    if (!grid.TryGetValue(Key(cx + dx, cz + dz), out l)) continue;
                    foreach (int idx in l)
                    {
                        float x, z;
                        if (idx >= 0) { x = sim.State.mosambi[idx].x; z = sim.State.mosambi[idx].z; }
                        else { x = sim.State.palms[~idx].x; z = sim.State.palms[~idx].z; }
                        float d = (x - p.x) * (x - p.x) + (z - p.z) * (z - p.z);
                        if (d < bestD) { bestD = d; best = idx; }
                    }
                }
            return best;
        }

        public IInteractionTarget NearestTarget(Vector3 p, float maxDist)
        {
            if (sim == null) return null;
            int idx = Nearest(p, maxDist);
            if (idx == int.MinValue) return null;
            return idx >= 0 ? (IInteractionTarget)new TreeTarget(this, sim, false, idx) : new TreeTarget(this, sim, true, ~idx);
        }

        public Vector3 TreePosition(bool palm, int i)
        {
            return palm ? new Vector3(sim.State.palms[i].x, 0, sim.State.palms[i].z) : new Vector3(sim.State.mosambi[i].x, 0, sim.State.mosambi[i].z);
        }

        public void Select(bool palm, int index)
        {
            SelectedMosambi = palm ? -1 : index;
            SelectedPalm = palm ? index : -1;
            GameManager.Instance.UI.OpenTreeInspector(palm, index);
        }

        public void ClearSelection() { SelectedMosambi = SelectedPalm = -1; }

        /// <summary>Aerial camera: tap a tree to inspect it.</summary>
        public void TrySelectAtScreen(Vector2 screen)
        {
            var cam = GameManager.Instance.Cam.Cam;
            Ray r = cam.ScreenPointToRay(screen);
            if (Mathf.Abs(r.direction.y) < 0.01f) return;
            float t = -r.origin.y / r.direction.y;
            Vector3 p = r.origin + r.direction * t;
            int idx = Nearest(p, 4.5f);
            if (idx == int.MinValue) return;
            if (idx >= 0) Select(false, idx); else Select(true, ~idx);
        }

        void Update()
        {
            if (sim == null || root == null) return;
            refreshCooldown -= Time.deltaTime;
            if (dirty && refreshCooldown <= 0f) { RefreshAll(); dirty = false; refreshCooldown = 0.4f; }

            // Selection ring
            int m = SelectedMosambi, pl = SelectedPalm;
            if (m >= 0 || pl >= 0)
            {
                Vector3 pos = TreePosition(pl >= 0, pl >= 0 ? pl : m);
                marker.gameObject.SetActive(true);
                marker.position = pos + Vector3.up * 0.08f;
                float s = (pl >= 0 ? 5f : 3.2f) * (1f + Mathf.Sin(Time.time * 4f) * 0.05f);
                marker.localScale = new Vector3(s, 1f, s);
            }
            else marker.gameObject.SetActive(false);

            // Wind sway for trees near the camera
            var cam = GameManager.Instance.Cam;
            if (cam == null) return;
            Vector3 c = cam.transform.position;
            float wind = sim.Weather.Today.windKph;
            float amp = 0.6f + wind * 0.08f;
            int cx = Mathf.FloorToInt(c.x / Cell), cz = Mathf.FloorToInt(c.z / Cell);
            for (int dx = -3; dx <= 3; dx++)
                for (int dz = -3; dz <= 3; dz++)
                {
                    List<int> l;
                    if (!grid.TryGetValue(Key(cx + dx, cz + dz), out l)) continue;
                    foreach (int idx in l)
                    {
                        float ph = Time.time * 1.3f + idx * 0.37f;
                        if (idx >= 0) mos[idx].canopy.localRotation = Quaternion.Euler(Mathf.Sin(ph) * amp * 0.6f, 0, Mathf.Cos(ph * 0.8f) * amp * 0.6f);
                        else palms[~idx].crown.localRotation = Quaternion.Euler(Mathf.Sin(ph) * amp, 0, Mathf.Cos(ph * 0.7f) * amp);
                    }
                }
        }

        static int HealthBucket(float h)
        {
            if (h >= 85f) return 0; if (h >= 70f) return 1; if (h >= 55f) return 2; if (h >= 40f) return 3; if (h >= 25f) return 4; return 5;
        }

        int BasinBucket(float moisture) { return moisture < 0.25f ? 0 : (moisture < 0.5f ? 1 : (moisture < 0.95f ? 2 : 3)); }

        public void RefreshAll()
        {
            var st = sim.State;
            for (int i = 0; i < mos.Count; i++)
            {
                var t = st.mosambi[i]; var v = mos[i];
                float r = Mathf.Sqrt(sim.Mosambi.Canopy(t) / Mathf.PI) * 2f;
                float wilt = t.moisture < 0.12f ? 0.88f : 1f;
                v.canopy.localScale = new Vector3(r, r * 0.85f * wilt, r);
                v.canopy.localPosition = Vector3.up * (0.9f + r * 0.38f);
                int hb = HealthBucket(t.health);
                if (t.psylla > 35f || t.canker > 35f) hb = Mathf.Min(5, hb + 1);
                v.canopyR.sharedMaterial = canopyMats[hb];
                bool fruit = sim.Mosambi.HasFruit(t) && t.fruitWeightG > 25f;
                v.fruitR.enabled = fruit;
                if (fruit)
                {
                    v.fruitMF.sharedMesh = fruitMeshes[t.fruitCount > 260 ? 2 : (t.fruitCount > 110 ? 1 : 0)];
                    v.fruitR.sharedMaterial = t.stage == MosambiStage.Mature ? (t.stageDays > MosambiSystem.HarvestWindowDays ? fruitOver : fruitRipe) : fruitGreen;
                    float fs = Mathf.Lerp(0.35f, 1f, Mathf.Clamp01(t.fruitWeightG / 200f));
                    v.fruitR.transform.localScale = Vector3.one * (0.5f + fs * 0.03f);
                }
                v.flowerR.enabled = t.stage == MosambiStage.Flowering;
                v.basinR.sharedMaterial = basinMats[BasinBucket(t.moisture)];
                v.weedR.enabled = t.weeds > 30f;
                if (v.weedR.enabled) v.weedR.transform.localScale = new Vector3(1f, Mathf.Lerp(0.5f, 1.4f, t.weeds / 100f), 1f);
            }
            for (int i = 0; i < palms.Count; i++)
            {
                var p = st.palms[i]; var v = palms[i];
                int hb = HealthBucket(p.health);
                if (p.beetle > 35f || p.budRot > 35f) hb = Mathf.Min(5, hb + 1);
                v.crownR.sharedMaterial = palmMats[hb];
                int ripe = Mathf.Min(4, p.ripeBunchDays.Count);
                v.ripeR.enabled = ripe > 0;
                if (ripe > 0) v.ripeMF.sharedMesh = ripeBunchMeshes[ripe];
                int green = Mathf.Min(4, (p.bunchAges.Count + 1) / 2);
                v.greenR.enabled = green > 0;
                if (green > 0) v.greenMF.sharedMesh = greenBunchMeshes[green];
                v.basinR.sharedMaterial = basinMats[BasinBucket(p.moisture)];
                v.weedR.enabled = p.weeds > 30f;
            }
        }
    }

    /// <summary>Interaction wrapper for a simulated tree.</summary>
    public class TreeTarget : IInteractionTarget
    {
        readonly TreeManager mgr; readonly FarmSimulation sim; readonly bool palm; readonly int index;
        public TreeTarget(TreeManager m, FarmSimulation s, bool palm, int index) { mgr = m; sim = s; this.palm = palm; this.index = index; }

        public string Title { get { return palm ? "Oil palm " + sim.State.palms[index].id : "Mosambi " + sim.State.mosambi[index].id; } }
        public Vector3 Position { get { return mgr.TreePosition(palm, index); } }

        public string Subtitle
        {
            get
            {
                if (palm)
                {
                    var p = sim.State.palms[index];
                    return "Health " + p.health.ToString("0") + "% · Water " + (p.moisture * 100f).ToString("0") + "% · Ripe bunches " + p.ripeBunchDays.Count;
                }
                var t = sim.State.mosambi[index];
                return sim.Mosambi.StageLabel(t) + " · Health " + t.health.ToString("0") + "% · Water " + (t.moisture * 100f).ToString("0") + "%";
            }
        }

        public void GetActions(List<InteractionAction> a)
        {
            var gm = GameManager.Instance;
            var player = gm.Player;
            a.Add(new InteractionAction("Inspect", () => mgr.Select(palm, index)));
            if (palm)
            {
                var p = sim.State.palms[index];
                a.Add(new InteractionAction("Harvest FFB (" + p.ripeBunchDays.Count + ")", () => player.BeginAction("Cutting bunches", 2.5f, 12, 4f, () =>
                {
                    var r = sim.Palms.Harvest(p);
                    gm.UI.Toast(r.bunches > 0 ? "Cut " + r.bunches + " bunch(es): " + SimMath.Kg(r.Total) + " FFB" + (r.kgLow > 0 ? " (some over-ripe)" : "") : "No ripe bunches.", 1);
                }, Position), p.ripeBunchDays.Count > 0));
                a.Add(new InteractionAction("Water 200 L", () => player.BeginAction("Watering", 2f, 15, 1.5f, () => { sim.Palms.Water(p, 200f); gm.UI.Toast("Watered " + p.id + ": soil moisture " + (p.moisture * 100f).ToString("0") + "%", 1); }, Position)));
                if (p.weeds > 20f) a.Add(new InteractionAction("Weed basin", () => player.BeginAction("Weeding", 2.5f, 20, 4f, () => sim.Palms.Weed(p), Position)));
            }
            else
            {
                var t = sim.State.mosambi[index];
                if (sim.Mosambi.CanHarvest(t))
                    a.Add(new InteractionAction("Harvest (" + t.fruitCount + " fruits)", () => player.BeginAction("Harvesting", 3f, 30, 5f, () =>
                    {
                        var r = sim.Mosambi.Harvest(t);
                        gm.UI.Toast("Picked " + r.fruits + " fruits: " + SimMath.Kg(r.Total) + " (A " + SimMath.Kg(r.kgA) + ", B " + SimMath.Kg(r.kgB) + ", C " + SimMath.Kg(r.kgC) + ")", 1);
                    }, Position)));
                a.Add(new InteractionAction("Water 60 L", () => player.BeginAction("Watering", 2f, 10, 1f, () => { sim.Mosambi.Water(t, 60f); gm.UI.Toast("Watered " + t.id + ": soil moisture " + (t.moisture * 100f).ToString("0") + "%", 1); }, Position)));
                if (t.weeds > 20f) a.Add(new InteractionAction("Weed basin", () => player.BeginAction("Weeding", 2f, 15, 3f, () => sim.Mosambi.Weed(t), Position)));
            }
        }
    }
}
