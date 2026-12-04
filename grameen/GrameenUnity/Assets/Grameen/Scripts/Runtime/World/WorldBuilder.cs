using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Anchor points created by the builders. Managers attach behaviour
    /// (interactables, visuals) to these instead of searching the hierarchy.</summary>
    public class WorldRefs
    {
        public Transform root;
        // Farmhouse
        public Transform bed, kidsBed, stove, wardrobe, computer, officeChair, swing, cot, tv, frontDoor;
        public readonly Dictionary<string, GameObject> furnitureSlots = new Dictionary<string, GameObject>();
        public readonly List<Renderer> interiorWalls = new List<Renderer>();
        public readonly List<Light> houseLights = new List<Light>();
        // Farm infrastructure
        public Transform palmPumpPanel, mosambiPumpPanel, openWellPanel;
        public GameObject palmCisternWater, mosambiCisternWater, openWellWater, canalWater;
        public Transform palmValveWest, palmValveEast, mosambiValve, leasedWellValve, canalMainGate;
        public readonly List<Transform> plotGates = new List<Transform>();
        public Transform implementRack, dieselDrum, fertStoreDoor, cropStoreDoor, fertStoreInside, cropStoreInside;
        public Vector3 tractorHome = new Vector3(22f, 0.6f, -5f);
        public Vector3 farmGate = new Vector3(-32f, 0f, -57f);
        public Vector3 houseFront = new Vector3(-6f, 0f, -13f);
        // Village
        public Transform fruitCentre, marketYard, oilPalmCentre, fertShop, dealership, workshop, bank, fuelPump, kirana, labourAdda;
        public readonly List<Vector3> villageWalkPoints = new List<Vector3>();
        public readonly List<KeyValuePair<string, Vector3>> landmarks = new List<KeyValuePair<string, Vector3>>();
    }

    /// <summary>Builds the entire 3D world procedurally. Layout is fictionalised and
    /// editable: tree/plot positions come from FarmLayout, everything else is here.</summary>
    public static class WorldBuilder
    {
        public const float VillageRoadZ = -64f;
        public const float FarmRoadX = -32f;
        static Font font;

        /// <summary>Ground height: flat farmland in the middle, rolling Deccan plateau outside.</summary>
        public static float Height(float x, float z)
        {
            float dx = Mathf.Max(0f, Mathf.Max(-320f - x, x - 580f));
            float dz = Mathf.Max(0f, Mathf.Max(-290f - z, z - 320f));
            float d = Mathf.Sqrt(dx * dx + dz * dz);
            if (d <= 0f) return 0f;
            float n = Mathf.PerlinNoise(x * 0.006f + 11f, z * 0.006f + 7f) * 0.7f + Mathf.PerlinNoise(x * 0.02f, z * 0.02f) * 0.3f;
            return Mathf.SmoothStep(0f, 1f, d / 220f) * (8f + n * 38f);
        }

        public static WorldRefs Build(Transform parent)
        {
            var refs = new WorldRefs();
            refs.root = new GameObject("World").transform;
            refs.root.SetParent(parent, false);
            BuildTerrain(refs.root);
            BuildFields(refs.root);
            BuildRoads(refs.root);
            FarmhouseBuilder.Build(refs.root, refs);
            InfrastructureBuilder.Build(refs.root, refs);
            VillageBuilder.Build(refs.root, refs);
            BuildNature(refs.root);
            refs.landmarks.Add(new KeyValuePair<string, Vector3>("Farmhouse", new Vector3(0, 0, 0)));
            refs.landmarks.Add(new KeyValuePair<string, Vector3>("Mosambi orchard", new Vector3(105, 0, 0)));
            refs.landmarks.Add(new KeyValuePair<string, Vector3>("Oil palm", new Vector3(100, 0, 146)));
            refs.landmarks.Add(new KeyValuePair<string, Vector3>("Leased land", new Vector3(-117, 0, -135)));
            refs.landmarks.Add(new KeyValuePair<string, Vector3>("Village & market", new Vector3(410, 0, -64)));
            return refs;
        }

        // ------------------------------------------------------------------
        static void BuildTerrain(Transform root)
        {
            Vector3 center = new Vector3(130f, 0f, 20f);
            var mesh = ProcMesh.Terrain(1700f, 1400f, 120, (x, z) => Height(x + center.x, z + center.z), new Vector2(1, 1));
            var go = ProcMesh.Make("Ground", root, mesh, MaterialLibrary.Grass, center, Vector3.one);
            go.AddComponent<MeshCollider>().sharedMesh = mesh;
            go.isStatic = true;
            go.GetComponent<Renderer>().shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            MaterialLibrary.Grass.SetTextureScale(MaterialLibrary.IsUrp ? "_BaseMap" : "_MainTex", new Vector2(220, 180));
        }

        /// <summary>Flat ground overlay (soil types, yards, neighbour fields).</summary>
        public static GameObject Patch(Transform parent, string name, Material mat, float x0, float z0, float x1, float z1, float y = 0.02f)
        {
            var go = ProcMesh.Make(name, parent, ProcMesh.Quad, mat, new Vector3((x0 + x1) * 0.5f, y, (z0 + z1) * 0.5f), new Vector3(x1 - x0, 1f, z1 - z0));
            go.isStatic = true;
            go.GetComponent<Renderer>().shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            return go;
        }

        static void BuildFields(Transform root)
        {
            var t = new GameObject("Fields").transform; t.SetParent(root, false);
            // Black soil under the oil palm, red soil under the mosambi.
            Patch(t, "OilPalmSoil", MaterialLibrary.BlackSoil, -16f, 57f, 224f, 238f, 0.03f);
            Patch(t, "MosambiSoil", MaterialLibrary.RedSoil, 42f, -46f, 168f, 46f, 0.03f);
            Patch(t, "Yard", MaterialLibrary.Murram, -30f, -26f, 34f, -11f, 0.05f);
            Patch(t, "LeasedLandBorder", MaterialLibrary.Get("bund", Color.white, 0.05f, MaterialLibrary.Noise("bund", new Color(0.5f, 0.42f, 0.3f), new Color(0.6f, 0.52f, 0.38f), 12f), new Vector2(30, 20)), -218f, -203f, -14f, -67f, 0.015f);
            // Neighbouring farms make the countryside feel cultivated.
            var paddy = MaterialLibrary.Get("nb_paddy", Color.white, 0.2f, MaterialLibrary.Noise("nb_paddy", new Color(0.32f, 0.5f, 0.18f), new Color(0.45f, 0.62f, 0.25f), 25f), new Vector2(20, 20));
            var cotton = MaterialLibrary.Get("nb_cotton", Color.white, 0.05f, MaterialLibrary.Noise("nb_cotton", new Color(0.35f, 0.42f, 0.22f), new Color(0.85f, 0.85f, 0.8f), 40f, 128, 0.4f), new Vector2(25, 25));
            var stubble = MaterialLibrary.Get("nb_stubble", Color.white, 0.05f, MaterialLibrary.Noise("nb_stubble", new Color(0.62f, 0.52f, 0.3f), new Color(0.75f, 0.66f, 0.42f), 30f), new Vector2(25, 25));
            Patch(t, "NeighbourPaddy", paddy, -300f, 0f, -45f, 120f);
            Patch(t, "NeighbourCotton", cotton, -300f, 130f, -45f, 280f);
            Patch(t, "NeighbourStubble", stubble, 240f, 60f, 330f, 260f);
            Patch(t, "NeighbourPaddy2", paddy, 238f, -50f, 320f, 40f);
            Patch(t, "NeighbourCotton2", cotton, 20f, -250f, 300f, -80f);
            Patch(t, "NeighbourStubble2", stubble, -300f, -260f, -235f, -70f);
        }

        static void BuildRoads(Transform root)
        {
            var t = new GameObject("Roads").transform; t.SetParent(root, false);
            Patch(t, "VillageRoad", MaterialLibrary.Asphalt, -330f, VillageRoadZ - 3.5f, 600f, VillageRoadZ + 3.5f, 0.08f);
            Patch(t, "VillageRoadShoulderN", MaterialLibrary.Murram, -330f, VillageRoadZ + 3.5f, 600f, VillageRoadZ + 5f, 0.06f);
            Patch(t, "VillageRoadShoulderS", MaterialLibrary.Murram, -330f, VillageRoadZ - 5f, 600f, VillageRoadZ - 3.5f, 0.06f);
            Patch(t, "FarmRoad", MaterialLibrary.Murram, FarmRoadX - 2.5f, VillageRoadZ, FarmRoadX + 2.5f, 245f, 0.07f);
            Patch(t, "OrchardPath", MaterialLibrary.Murram, FarmRoadX, -52f, 180f, -48f, 0.07f);
            Patch(t, "PalmPath", MaterialLibrary.Murram, FarmRoadX, 52f, 206f, 56f, 0.07f);
            Patch(t, "PumpPath", MaterialLibrary.Murram, 174f, -48f, 178f, -2f, 0.07f);
            Patch(t, "LeasedPath", MaterialLibrary.Murram, -14f, -212f, -10f, VillageRoadZ, 0.07f);
            Patch(t, "VillageLane", MaterialLibrary.Murram, 455f, -60f, 460f, 60f, 0.07f);
            // Centre line dashes
            var sb = new StaticBatch();
            var paint = MaterialLibrary.Flat(new Color(0.85f, 0.82f, 0.7f));
            for (float x = -320f; x < 590f; x += 9f) sb.Box(paint, new Vector3(x, 0.09f, VillageRoadZ), new Vector3(4f, 0.01f, 0.15f));
            sb.Finish(t, "RoadPaint", false);
        }

        // ------------------------------------------------------------------
        static void BuildNature(Transform root)
        {
            var t = new GameObject("Nature").transform; t.SetParent(root, false);
            var rnd = new System.Random(42);
            var sb = new StaticBatch(Layers.Props);
            var trunks = new StaticBatch();
            var neem = MaterialLibrary.Leaf(new Color(0.22f, 0.38f, 0.14f));
            var tamarind = MaterialLibrary.Leaf(new Color(0.2f, 0.32f, 0.12f));
            var palmyraLeaf = MaterialLibrary.Leaf(new Color(0.32f, 0.4f, 0.18f));

            // Roadside neem / tamarind avenue.
            for (float x = -310f; x < 580f; x += 24f)
            {
                if (Mathf.Abs(x - FarmRoadX) < 10f || Mathf.Abs(x + 12f) < 8f || (x > 320f && x < 500f)) continue;
                for (int side = -1; side <= 1; side += 2)
                {
                    if (rnd.NextDouble() < 0.25) continue;
                    Vector3 p = new Vector3(x + (float)rnd.NextDouble() * 6f, 0, VillageRoadZ + side * (9f + (float)rnd.NextDouble() * 3f));
                    BroadTree(trunks, sb, rnd.NextDouble() < 0.6 ? neem : tamarind, p, 0.8f + (float)rnd.NextDouble() * 0.6f, rnd.Next(5));
                }
            }
            // Shade trees around the farmhouse.
            BroadTree(trunks, sb, tamarind, new Vector3(-42f, 0, 18f), 1.6f, 1);
            BroadTree(trunks, sb, neem, new Vector3(32f, 0, 24f), 1.2f, 2);
            BroadTree(trunks, sb, neem, new Vector3(-36f, 0, -32f), 1.1f, 3);
            BroadTree(trunks, sb, MaterialLibrary.Leaf(new Color(0.18f, 0.35f, 0.12f)), new Vector3(30f, 0, -34f), 1.0f, 4); // mango

            // Palmyra (toddy) palms on field bunds - a signature of the Telangana landscape.
            for (int i = 0; i < 70; i++)
            {
                Vector3 p = RandomCountryside(rnd);
                Palmyra(trunks, sb, palmyraLeaf, p, 0.8f + (float)rnd.NextDouble() * 0.5f, rnd.Next(4));
            }
            for (int i = 0; i < 12; i++)
                Palmyra(trunks, sb, palmyraLeaf, new Vector3(-220f + i * 17f + (float)rnd.NextDouble() * 4f, 0, -64f - 6.5f - (float)rnd.NextDouble() * 1.5f), 0.9f, i % 4);

            // Granite boulders and tors.
            var granite = MaterialLibrary.Granite;
            for (int i = 0; i < 140; i++)
            {
                Vector3 p = i < 100 ? RandomOutside(rnd) : RandomCountryside(rnd);
                float s = i < 100 ? 2f + (float)rnd.NextDouble() * 9f : 0.8f + (float)rnd.NextDouble() * 2.5f;
                p.y = Height(p.x, p.z) - s * 0.25f;
                sb.Mesh(granite, ProcMesh.Lumpy(rnd.Next(6)), p, Quaternion.Euler(0, (float)rnd.NextDouble() * 360f, 0), new Vector3(s * 1.3f, s * 0.85f, s));
                if (s > 6f && rnd.NextDouble() < 0.6) // stacked tor
                    sb.Mesh(granite, ProcMesh.Lumpy(rnd.Next(6)), p + Vector3.up * s * 0.55f, Quaternion.Euler(0, (float)rnd.NextDouble() * 360f, 0), new Vector3(s * 0.7f, s * 0.55f, s * 0.6f));
            }
            // Bushes and hedges along the farm boundary.
            var bush = MaterialLibrary.Leaf(new Color(0.3f, 0.4f, 0.17f));
            for (int i = 0; i < 160; i++)
            {
                Vector3 p = RandomCountryside(rnd);
                float s = 0.8f + (float)rnd.NextDouble() * 1.6f;
                sb.Mesh(bush, ProcMesh.Lumpy(rnd.Next(6)), p + Vector3.up * s * 0.3f, Quaternion.identity, new Vector3(s * 1.4f, s, s * 1.4f));
            }
            // Distant trees on the hills.
            for (int i = 0; i < 160; i++)
            {
                Vector3 p = RandomOutside(rnd);
                p.y = Height(p.x, p.z);
                BroadTree(trunks, sb, neem, p, 0.8f + (float)rnd.NextDouble() * 0.6f, rnd.Next(5));
            }
            sb.Finish(t, "Vegetation");
            trunks.Finish(t, "Trunks");
            BuildFence(t);
        }

        static Vector3 RandomCountryside(System.Random rnd)
        {
            for (int tries = 0; tries < 50; tries++)
            {
                var p = new Vector3(-310f + (float)rnd.NextDouble() * 880f, 0, -280f + (float)rnd.NextDouble() * 590f);
                if (InsideFarm(p, 12f) || (p.x > 310f && p.x < 560f && p.z > -130f && p.z < 80f)) continue;
                if (Mathf.Abs(p.z - VillageRoadZ) < 8f || Mathf.Abs(p.x - FarmRoadX) < 6f) continue;
                if (p.x > -222f && p.x < -10f && p.z > -212f && p.z < -66f) continue; // leased land
                return p;
            }
            return new Vector3(-280f, 0, 280f);
        }

        static Vector3 RandomOutside(System.Random rnd)
        {
            float a = (float)rnd.NextDouble() * Mathf.PI * 2f;
            float r = 470f + (float)rnd.NextDouble() * 280f;
            return new Vector3(130f + Mathf.Cos(a) * r * 1.2f, 0, 20f + Mathf.Sin(a) * r);
        }

        public static bool InsideFarm(Vector3 p, float margin)
        {
            return p.x > -36f - margin && p.x < 232f + margin && p.z > -56f - margin && p.z < 242f + margin;
        }

        public static void BroadTree(StaticBatch trunks, StaticBatch leaves, Material leaf, Vector3 p, float s, int seed)
        {
            trunks.Cylinder(MaterialLibrary.Bark, p, 0.35f * s, 0.22f * s, 3.2f * s, 8);
            leaves.Mesh(leaf, ProcMesh.Lumpy(seed), p + Vector3.up * 5f * s, Quaternion.Euler(0, seed * 47f, 0), new Vector3(7.5f, 5f, 7.5f) * s);
            leaves.Mesh(leaf, ProcMesh.Lumpy(seed + 1), p + new Vector3(1.8f, 3.9f, 1.1f) * s, Quaternion.identity, new Vector3(4.2f, 3.2f, 4.2f) * s);
            leaves.Mesh(leaf, ProcMesh.Lumpy(seed + 2), p + new Vector3(-1.6f, 4.2f, -1.4f) * s, Quaternion.identity, new Vector3(4.5f, 3.4f, 4f) * s);
        }

        static void Palmyra(StaticBatch trunks, StaticBatch leaves, Material leaf, Vector3 p, float s, int seed)
        {
            float h = 11f * s;
            trunks.Cylinder(MaterialLibrary.PalmTrunk, p, 0.32f * s, 0.24f * s, h, 8);
            // fan-leaf crown approximated by a spiky lumpy sphere
            leaves.Mesh(leaf, ProcMesh.Lumpy(seed + 10), p + Vector3.up * (h + 0.8f * s), Quaternion.Euler(0, seed * 30f, 0), new Vector3(4.2f, 3.2f, 4.2f) * s);
        }

        static void BuildFence(Transform t)
        {
            // Granite slab fence posts with barbed wire around the farm.
            var sb = new StaticBatch(Layers.Props);
            var post = MaterialLibrary.Granite;
            var wire = MaterialLibrary.Metal(new Color(0.35f, 0.33f, 0.3f));
            float x0 = -36f, x1 = 232f, z0 = -56f, z1 = 242f;
            System.Action<Vector2, Vector2> run = (a, b) =>
            {
                float len = Vector2.Distance(a, b);
                int n = Mathf.Max(1, Mathf.RoundToInt(len / 3.5f));
                for (int i = 0; i <= n; i++)
                {
                    Vector2 p = Vector2.Lerp(a, b, i / (float)n);
                    sb.Box(post, new Vector3(p.x, 0.65f, p.y), new Vector3(0.22f, 1.3f, 0.14f));
                }
                for (int w = 0; w < 3; w++) sb.Wall(wire, a, b, 0.4f + w * 0.35f, 0.42f + w * 0.35f, 0.02f, false);
            };
            run(new Vector2(x0, z0), new Vector2(FarmRoadX - 3.5f, z0));
            run(new Vector2(FarmRoadX + 3.5f, z0), new Vector2(x1, z0));
            run(new Vector2(x1, z0), new Vector2(x1, z1));
            run(new Vector2(x1, z1), new Vector2(x0, z1));
            run(new Vector2(x0, z1), new Vector2(x0, z0));
            sb.Finish(t, "FarmFence");
        }

        // ------------------------------------------------------------------
        public static Font SignFont()
        {
            if (font != null) return font;
            try { font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf"); } catch { font = null; }
            if (font == null) { try { font = Resources.GetBuiltinResource<Font>("Arial.ttf"); } catch { font = null; } }
            return font;
        }

        /// <summary>Painted sign board with 3D text.</summary>
        public static void Sign(Transform parent, string text, Vector3 pos, float yRot, Color board, Color ink, float width = 4f)
        {
            var s = new GameObject("Sign_" + text).transform;
            s.SetParent(parent, false);
            s.localPosition = pos;
            s.localRotation = Quaternion.Euler(0, yRot, 0);
            ProcMesh.Make("Board", s, ProcMesh.Box, MaterialLibrary.Flat(board), Vector3.zero, new Vector3(width, 0.9f, 0.08f));
            var f = SignFont();
            if (f == null) return;
            var txt = new GameObject("Text");
            txt.transform.SetParent(s, false);
            txt.transform.localPosition = new Vector3(0, 0, -0.06f);
            var tm = txt.AddComponent<TextMesh>();
            tm.font = f;
            tm.text = text;
            tm.anchor = TextAnchor.MiddleCenter;
            tm.alignment = TextAlignment.Center;
            tm.characterSize = 0.09f;
            tm.fontSize = 48;
            tm.color = ink;
            txt.GetComponent<MeshRenderer>().sharedMaterial = f.material;
            float maxW = width * 0.92f;
            var r = txt.GetComponent<MeshRenderer>();
            if (r.bounds.size.x > maxW && r.bounds.size.x > 0.01f) tm.characterSize *= maxW / r.bounds.size.x;
        }

        /// <summary>Wall with door openings (each door: centre offset along the wall, width).</summary>
        public static void WallWithDoors(StaticBatch sb, Material m, Vector2 a, Vector2 b, float y0, float y1, float thick, float doorHeight, params float[] doorsCentreWidth)
        {
            float len = Vector2.Distance(a, b);
            Vector2 dir = (b - a) / len;
            var cuts = new List<Vector2>();
            for (int i = 0; i + 1 < doorsCentreWidth.Length; i += 2) cuts.Add(new Vector2(doorsCentreWidth[i] - doorsCentreWidth[i + 1] * 0.5f, doorsCentreWidth[i] + doorsCentreWidth[i + 1] * 0.5f));
            cuts.Sort((p, q) => p.x.CompareTo(q.x));
            float cur = 0f;
            foreach (var c in cuts)
            {
                if (c.x > cur) sb.Wall(m, a + dir * cur, a + dir * c.x, y0, y1, thick);
                sb.Wall(m, a + dir * c.x, a + dir * c.y, y0 + doorHeight, y1, thick, false); // lintel
                cur = c.y;
            }
            if (cur < len) sb.Wall(m, a + dir * cur, b, y0, y1, thick);
        }

        /// <summary>Hinged door leaf that opens automatically.</summary>
        public static Transform Door(Transform parent, Vector3 hinge, float yRot, float width, float height, Material m)
        {
            var pivot = new GameObject("Door").transform;
            pivot.SetParent(parent, false);
            pivot.localPosition = hinge;
            pivot.localRotation = Quaternion.Euler(0, yRot, 0);
            ProcMesh.Make("Leaf", pivot, ProcMesh.Box, m, new Vector3(width * 0.5f, height * 0.5f, 0), new Vector3(width, height, 0.06f));
            pivot.gameObject.AddComponent<AutoDoor>();
            return pivot;
        }
    }
}
