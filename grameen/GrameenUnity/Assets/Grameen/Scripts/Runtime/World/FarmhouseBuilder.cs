using UnityEngine;

namespace Grameen
{
    /// <summary>Telangana-style RCC farmhouse: front veranda with pillars, living room
    /// with a wooden swing, farm office, two bedrooms, bathroom, kitchen, walled
    /// courtyard with a tulsi kota, plus the machinery shed / garage and store rooms.
    /// Floor plan is fictional and editable here.</summary>
    public static class FarmhouseBuilder
    {
        public const float Floor = 0.3f, WallTop = 3.3f, DoorH = 2.15f;

        public static void Build(Transform world, WorldRefs refs)
        {
            var root = new GameObject("Farmhouse").transform;
            root.SetParent(world, false);
            var ext = new StaticBatch();
            var inner = new StaticBatch();
            var outer = MaterialLibrary.Plaster(new Color(0.93f, 0.86f, 0.62f));   // pale yellow lime wash
            var trim = MaterialLibrary.Plaster(new Color(0.55f, 0.22f, 0.18f));    // maroon trim
            var interior = MaterialLibrary.Get("interior_wall", Color.white, 0.05f, MaterialLibrary.Noise("interior_wall", new Color(0.86f, 0.88f, 0.84f), Color.white, 6f, 64, 0.05f), new Vector2(2, 2));
            var floor = MaterialLibrary.Get("redoxide", new Color(0.55f, 0.2f, 0.16f), 0.55f);
            var wood = MaterialLibrary.Wood;
            var concrete = MaterialLibrary.Concrete;

            // Plinth + floors
            ext.Box(concrete, new Vector3(0, Floor * 0.5f, -1.5f), new Vector3(24.4f, Floor, 19.4f), 0, true);
            inner.Box(floor, new Vector3(0, Floor + 0.005f, 0), new Vector3(23.8f, 0.01f, 15.8f));
            inner.Box(floor, new Vector3(0, Floor + 0.005f, -9.6f), new Vector3(24f, 0.01f, 2.8f));
            ext.Box(concrete, new Vector3(-6f, 0.1f, -11.6f), new Vector3(3f, 0.2f, 0.8f), 0, true); // front step

            // Outer walls (both faces lime-washed)
            WorldBuilder.WallWithDoors(ext, outer, new Vector2(-12, -8), new Vector2(12, -8), Floor, WallTop, 0.25f, DoorH, 6f, 1.3f);       // south: front door at x=-6
            WorldBuilder.WallWithDoors(ext, outer, new Vector2(-12, 8), new Vector2(12, 8), Floor, WallTop, 0.25f, DoorH, 21f, 1.1f);        // north: back door x=9
            WorldBuilder.WallWithDoors(ext, outer, new Vector2(12, -8), new Vector2(12, 8), Floor, WallTop, 0.25f, DoorH, 4f, 1.1f);         // east: office side door z=-4
            ext.Wall(outer, new Vector2(-12, -8), new Vector2(-12, 8), Floor, WallTop, 0.25f);
            // Interior partitions
            WorldBuilder.WallWithDoors(inner, interior, new Vector2(-12, 1), new Vector2(12, 1), Floor, WallTop, 0.15f, DoorH, 4f, 1f, 11.5f, 1f, 16.5f, 0.9f, 21f, 1f);
            inner.Wall(interior, new Vector2(-4, 1), new Vector2(-4, 8), Floor, WallTop, 0.15f);
            inner.Wall(interior, new Vector2(3, 1), new Vector2(3, 8), Floor, WallTop, 0.15f);
            inner.Wall(interior, new Vector2(6, 1), new Vector2(6, 8), Floor, WallTop, 0.15f);
            WorldBuilder.WallWithDoors(inner, interior, new Vector2(4, -8), new Vector2(4, 1), Floor, WallTop, 0.15f, DoorH, 4.5f, 1f);

            // Roof slab with parapet, maroon band
            ext.Box(concrete, new Vector3(0, WallTop + 0.1f, 0), new Vector3(24.6f, 0.2f, 16.6f), 0, true);
            ext.Box(concrete, new Vector3(0, WallTop - 0.1f, -9.6f), new Vector3(24.6f, 0.16f, 3.2f), 0, true); // veranda slab
            ext.Box(trim, new Vector3(0, WallTop + 0.05f, -11.2f), new Vector3(24.6f, 0.3f, 0.12f));
            foreach (var side in new[] { -1f, 1f })
            {
                ext.Box(outer, new Vector3(0, WallTop + 0.55f, 8.2f * side), new Vector3(24.6f, 0.8f, 0.2f));
                ext.Box(outer, new Vector3(12.2f * side, WallTop + 0.55f, 0), new Vector3(0.2f, 0.8f, 16.6f));
            }
            ext.Box(trim, new Vector3(0, WallTop - 0.25f, -8.13f), new Vector3(24.5f, 0.2f, 0.02f));
            // Veranda pillars
            foreach (float x in new[] { -11.7f, -8f, -4f, 0f, 4f, 8f, 11.7f })
                ext.Box(trim, new Vector3(x, (Floor + WallTop) * 0.5f, -10.9f), new Vector3(0.3f, WallTop - Floor, 0.3f), 0, true);
            // Windows (frames + glass + grills) on outer walls
            var glass = MaterialLibrary.Glass;
            var grill = MaterialLibrary.Metal(new Color(0.2f, 0.35f, 0.3f));
            foreach (var w in new[] { new Vector3(-10f, 0, -8f), new Vector3(-2f, 0, -8f), new Vector3(8f, 0, -8f), new Vector3(-8f, 0, 8f), new Vector3(0f, 0, 8f) })
                Window(ext, wood, glass, grill, w, 0f);
            foreach (var w in new[] { new Vector3(-12f, 0, -4f), new Vector3(-12f, 0, 4f), new Vector3(12f, 0, 4.5f) })
                Window(ext, wood, glass, grill, w, 90f);

            // Doors (auto opening)
            WorldBuilder.Door(root, new Vector3(-6.65f, Floor, -8f), 0f, 1.3f, DoorH, wood);
            WorldBuilder.Door(root, new Vector3(8.45f, Floor, 8f), 0f, 1.1f, DoorH, wood);
            WorldBuilder.Door(root, new Vector3(12f, Floor, -4.55f), -90f, 1.1f, DoorH, wood);
            WorldBuilder.Door(root, new Vector3(-8.5f, Floor, 1f), 0f, 1f, DoorH, wood);
            WorldBuilder.Door(root, new Vector3(-1f, Floor, 1f), 0f, 1f, DoorH, wood);
            WorldBuilder.Door(root, new Vector3(4.05f, Floor, 1f), 0f, 0.9f, DoorH, wood);
            WorldBuilder.Door(root, new Vector3(4f, Floor, -4f), -90f, 1f, DoorH, wood);
            WorldBuilder.Sign(root, "GRAMEEN FARM", new Vector3(-6f, 2.75f, -8.2f), 0f, new Color(0.55f, 0.22f, 0.18f), new Color(1f, 0.9f, 0.6f), 3.2f);

            // ---------------- Courtyard (north) ----------------
            var cw = MaterialLibrary.Brick;
            ext.Wall(cw, new Vector2(-12.2f, 8f), new Vector2(-12.2f, 22f), 0f, 1.7f, 0.25f);
            ext.Wall(cw, new Vector2(12.2f, 8f), new Vector2(12.2f, 22f), 0f, 1.7f, 0.25f);
            WorldBuilder.WallWithDoors(ext, cw, new Vector2(-12.2f, 22f), new Vector2(12.2f, 22f), 0f, 1.7f, 0.25f, 1.7f, 12.2f, 2.2f);
            WorldBuilder.Patch(root, "CourtyardFloor", MaterialLibrary.Concrete, -12f, 8f, 12f, 22f, 0.03f);
            // Tulsi kota (sacred basil planter)
            ext.Box(MaterialLibrary.Plaster(new Color(0.95f, 0.95f, 0.92f)), new Vector3(0, 0.45f, 15f), new Vector3(0.9f, 0.9f, 0.9f), 45f, true);
            ext.Box(trim, new Vector3(0, 0.95f, 15f), new Vector3(1f, 0.12f, 1f), 45f);
            ext.Sphere(MaterialLibrary.Leaf(new Color(0.2f, 0.4f, 0.15f)), new Vector3(0, 1.3f, 15f), 0.4f, 1, 0.2f, 2);
            // Hand pump, clothesline, flower beds (marigold & jasmine)
            ext.Cylinder(grill, new Vector3(8f, 0f, 18f), 0.08f, 0.08f, 1.1f, 8);
            ext.Box(grill, new Vector3(8.2f, 1.05f, 18f), new Vector3(0.6f, 0.06f, 0.06f), 0);
            ext.Box(concrete, new Vector3(8f, 0.05f, 18f), new Vector3(1.2f, 0.1f, 1.2f));
            ext.Cylinder(wood, new Vector3(-9f, 0, 12f), 0.05f, 0.05f, 2f);
            ext.Cylinder(wood, new Vector3(-3f, 0, 12f), 0.05f, 0.05f, 2f);
            ext.Box(MaterialLibrary.Fabric(new Color(0.9f, 0.4f, 0.2f)), new Vector3(-6f, 1.6f, 12f), new Vector3(1.5f, 0.6f, 0.02f));
            ext.Box(MaterialLibrary.Fabric(new Color(0.2f, 0.5f, 0.7f)), new Vector3(-4.3f, 1.55f, 12f), new Vector3(1f, 0.7f, 0.02f));
            var marigold = MaterialLibrary.Flat(new Color(1f, 0.55f, 0.05f));
            var beds = MaterialLibrary.RedSoil;
            for (int i = 0; i < 2; i++)
            {
                float x = i == 0 ? -10.8f : 10.8f;
                ext.Box(beds, new Vector3(x, 0.1f, 16f), new Vector3(1.6f, 0.2f, 9f));
                for (int k = 0; k < 9; k++) ext.Sphere(k % 3 == 0 ? MaterialLibrary.Flat(Color.white) : marigold, new Vector3(x + ((k % 2) - 0.5f) * 0.6f, 0.4f, 12.2f + k * 0.95f), 0.22f, 1);
            }
            // Front garden: rangoli at the doorstep and potted plants on the veranda
            WorldBuilder.Patch(root, "Rangoli", MaterialLibrary.Get("rangoli", Color.white, 0.1f, Rangoli(), Vector2.one), -7.2f, -14f, -4.8f, -11.9f, 0.06f);
            for (int i = 0; i < 4; i++)
            {
                float x = -11f + i * 1.0f;
                ext.Cylinder(MaterialLibrary.Flat(new Color(0.6f, 0.3f, 0.15f)), new Vector3(x, Floor, -10.3f), 0.2f, 0.25f, 0.4f);
                ext.Sphere(MaterialLibrary.Leaf(new Color(0.2f, 0.45f, 0.18f)), new Vector3(x, Floor + 0.65f, -10.3f), 0.32f, 1, 0.25f, i);
            }

            BuildInterior(root, refs, inner, wood);
            ext.Finish(root, "Exterior");
            var innerRoot = inner.Finish(root, "Interior", false);
            foreach (var r in innerRoot.GetComponentsInChildren<Renderer>()) if (r.sharedMaterial == interior) refs.interiorWalls.Add(r);

            BuildGarageAndStores(world, refs);
        }

        static Texture2D Rangoli()
        {
            const int n = 128;
            var t = new Texture2D(n, n);
            var cols = new[] { new Color(0.9f, 0.1f, 0.3f), new Color(1f, 0.75f, 0.1f), new Color(0.1f, 0.6f, 0.3f), Color.white };
            for (int y = 0; y < n; y++)
                for (int x = 0; x < n; x++)
                {
                    float dx = (x - n / 2f) / (n / 2f), dy = (y - n / 2f) / (n / 2f);
                    float r = Mathf.Sqrt(dx * dx + dy * dy), a = Mathf.Atan2(dy, dx);
                    float petal = Mathf.Abs(Mathf.Cos(a * 4f)) * 0.55f + 0.25f;
                    Color c = new Color(0.62f, 0.4f, 0.26f);
                    if (r < 1f) c = r < petal ? cols[(int)(r * 6f) % 4] : (r > 0.9f ? Color.white : new Color(0.85f, 0.2f, 0.35f));
                    t.SetPixel(x, y, c);
                }
            t.Apply();
            return t;
        }

        static void Window(StaticBatch sb, Material frame, Material glass, Material grill, Vector3 center, float yRot)
        {
            Quaternion q = Quaternion.Euler(0, yRot, 0);
            Vector3 c = center + Vector3.up * 1.7f;
            sb.Box(frame, c, new Vector3(1.4f, 1.3f, 0.3f), yRot);
            sb.Box(glass, c, new Vector3(1.2f, 1.1f, 0.32f), yRot);
            for (int i = -2; i <= 2; i++) sb.Box(grill, c + q * new Vector3(i * 0.24f, 0, 0), new Vector3(0.03f, 1.1f, 0.36f), yRot);
        }

        static void BuildInterior(Transform root, WorldRefs refs, StaticBatch sb, Material wood)
        {
            var fabricRed = MaterialLibrary.Fabric(new Color(0.6f, 0.12f, 0.12f));
            var white = MaterialLibrary.Fabric(new Color(0.92f, 0.9f, 0.86f));
            var steel = MaterialLibrary.Metal(new Color(0.75f, 0.75f, 0.78f));
            var dark = MaterialLibrary.Flat(new Color(0.1f, 0.1f, 0.12f));

            // --- Living room: wooden swing (jhoola), charpai cot, purchasable sofa/TV/dining ---
            sb.Box(wood, new Vector3(-6f, 0.75f, -4f), new Vector3(1.8f, 0.08f, 0.7f));
            sb.Box(MaterialLibrary.Metal(new Color(0.4f, 0.35f, 0.3f)), new Vector3(-6.8f, 2.05f, -4f), new Vector3(0.03f, 2.5f, 0.03f));
            sb.Box(MaterialLibrary.Metal(new Color(0.4f, 0.35f, 0.3f)), new Vector3(-5.2f, 2.05f, -4f), new Vector3(0.03f, 2.5f, 0.03f));
            refs.swing = Anchor(root, "SwingSeat", new Vector3(-6f, 0.79f, -3.9f), 180f);
            // charpai: wooden frame with woven rope
            sb.Box(wood, new Vector3(-10.5f, 0.45f, -1.5f), new Vector3(1f, 0.08f, 2f));
            for (int i = 0; i < 4; i++) sb.Box(wood, new Vector3(-10.95f + (i % 2) * 0.9f, 0.22f, -2.4f + (i / 2) * 1.8f), new Vector3(0.08f, 0.45f, 0.08f));
            refs.cot = Anchor(root, "CotSeat", new Vector3(-10.5f, 0.5f, -1.5f), 90f);
            refs.furnitureSlots["sofa"] = FurnitureSofa(root);
            refs.furnitureSlots["tv"] = FurnitureTv(root);
            refs.furnitureSlots["dining"] = FurnitureDining(root);
            refs.tv = refs.furnitureSlots["tv"].transform;
            // God photo / calendar on the wall
            sb.Box(MaterialLibrary.Flat(new Color(0.85f, 0.6f, 0.2f)), new Vector3(-11.85f, 2.1f, -5f), new Vector3(0.04f, 0.7f, 0.5f));

            // --- Farm office ---
            sb.Box(wood, new Vector3(10.5f, 0.75f, -6.6f), new Vector3(2.4f, 0.06f, 1f), 0, true);
            for (int i = 0; i < 4; i++) sb.Box(wood, new Vector3(9.4f + (i % 2) * 2.2f, 0.5f, -7f + (i / 2) * 0.8f), new Vector3(0.06f, 0.5f, 0.06f));
            sb.Box(dark, new Vector3(10.5f, 1.12f, -6.85f), new Vector3(0.75f, 0.48f, 0.04f));          // monitor
            sb.Box(MaterialLibrary.Flat(new Color(0.2f, 0.45f, 0.7f)), new Vector3(10.5f, 1.12f, -6.82f), new Vector3(0.68f, 0.4f, 0.01f));
            sb.Box(dark, new Vector3(10.5f, 0.8f, -6.4f), new Vector3(0.5f, 0.02f, 0.18f));              // keyboard
            sb.Box(steel, new Vector3(6.5f, 1f, -7.5f), new Vector3(1.2f, 2f, 0.5f), 0, true);           // almirah for files
            sb.Box(MaterialLibrary.Flat(new Color(0.95f, 0.95f, 0.9f)), new Vector3(11.85f, 1.9f, -2.5f), new Vector3(0.04f, 0.8f, 1.2f)); // farm map on wall
            refs.computer = Anchor(root, "Computer", new Vector3(10.5f, 1f, -6.2f), 180f);
            refs.officeChair = Anchor(root, "OfficeChair", new Vector3(10.5f, 0.55f, -5.6f), 180f);
            sb.Box(wood, new Vector3(10.5f, 0.5f, -5.6f), new Vector3(0.5f, 0.05f, 0.5f));

            // --- Bedroom 1 ---
            sb.Box(wood, new Vector3(-9.5f, 0.55f, 5.6f), new Vector3(2f, 0.3f, 2.3f), 0, true);
            sb.Box(white, new Vector3(-9.5f, 0.75f, 5.6f), new Vector3(1.9f, 0.12f, 2.2f));
            sb.Box(fabricRed, new Vector3(-9.5f, 0.82f, 5.1f), new Vector3(1.9f, 0.04f, 1.2f));
            sb.Box(white, new Vector3(-9.5f, 0.85f, 6.4f), new Vector3(1.2f, 0.12f, 0.35f));
            sb.Box(wood, new Vector3(-9.5f, 1.1f, 6.8f), new Vector3(2f, 1f, 0.08f));
            refs.bed = Anchor(root, "Bed", new Vector3(-9.5f, 0.9f, 5.4f), 0f);
            sb.Box(steel, new Vector3(-5f, 1.1f, 7.5f), new Vector3(1.4f, 2.2f, 0.6f), 0, true);           // wardrobe (Godrej-style steel almirah)
            refs.wardrobe = Anchor(root, "Wardrobe", new Vector3(-5f, 1.1f, 7f), 0f);

            // --- Bedroom 2 ---
            sb.Box(wood, new Vector3(-1.5f, 0.5f, 6f), new Vector3(1.6f, 0.25f, 2f), 0, true);
            sb.Box(MaterialLibrary.Fabric(new Color(0.3f, 0.5f, 0.75f)), new Vector3(-1.5f, 0.68f, 6f), new Vector3(1.5f, 0.1f, 1.9f));
            refs.kidsBed = Anchor(root, "KidsBed", new Vector3(-1.5f, 0.8f, 5.8f), 0f);
            sb.Box(wood, new Vector3(1.8f, 0.8f, 7.6f), new Vector3(1.6f, 1f, 0.4f));                     // study table
            // --- Bathroom ---
            sb.Box(MaterialLibrary.Flat(new Color(0.2f, 0.4f, 0.75f)), new Vector3(4.5f, 0.55f, 6.8f), new Vector3(0.5f, 0.5f, 0.5f));  // bucket
            sb.Box(steel, new Vector3(4.5f, 1.2f, 7.8f), new Vector3(0.1f, 0.1f, 0.2f));
            // --- Kitchen ---
            var granite = MaterialLibrary.Granite;
            sb.Box(granite, new Vector3(11.4f, 0.85f, 4.5f), new Vector3(1.1f, 0.08f, 6.5f), 0, true);
            sb.Box(MaterialLibrary.Plaster(new Color(0.9f, 0.9f, 0.88f)), new Vector3(11.4f, 0.45f, 4.5f), new Vector3(1.05f, 0.8f, 6.4f), 0, true);
            sb.Box(dark, new Vector3(11.4f, 0.93f, 3.2f), new Vector3(0.5f, 0.08f, 0.8f));                 // gas stove
            sb.Cylinder(steel, new Vector3(11.4f, 0.97f, 3f), 0.18f, 0.16f, 0.2f);                         // pressure cooker
            sb.Cylinder(steel, new Vector3(11.4f, 0.97f, 3.4f), 0.15f, 0.15f, 0.12f);
            sb.Cylinder(MaterialLibrary.Flat(new Color(0.75f, 0.15f, 0.1f)), new Vector3(10.6f, 0.3f, 2f), 0.16f, 0.16f, 0.65f); // LPG cylinder
            for (int i = 0; i < 6; i++) sb.Cylinder(steel, new Vector3(11.75f, 1.6f, 2.5f + i * 0.5f), 0.12f, 0.12f, 0.25f);    // steel vessels on shelf
            sb.Box(wood, new Vector3(11.75f, 1.55f, 4f), new Vector3(0.35f, 0.04f, 3.5f));
            sb.Box(MaterialLibrary.Flat(new Color(0.85f, 0.85f, 0.88f)), new Vector3(6.6f, 0.9f, 7.4f), new Vector3(0.7f, 1.7f, 0.65f), 0, true); // fridge
            refs.stove = Anchor(root, "Stove", new Vector3(11f, 1f, 3.2f), 90f);

            // Ceiling tube lights (switched on at night by WeatherManager)
            foreach (var p in new[] { new Vector3(-4f, 3f, -3.5f), new Vector3(9f, 3f, 4.5f), new Vector3(8f, 3f, -4.5f), new Vector3(-8f, 3f, 4.5f) })
            {
                sb.Box(MaterialLibrary.Flat(Color.white), p + Vector3.up * 0.15f, new Vector3(1.2f, 0.05f, 0.08f));
                var lg = new GameObject("TubeLight").AddComponent<Light>();
                lg.transform.SetParent(root, false);
                lg.transform.localPosition = p;
                lg.type = LightType.Point;
                lg.range = 9f;
                lg.intensity = 0f;
                lg.color = new Color(0.95f, 0.97f, 1f);
                lg.shadows = LightShadows.None;
                refs.houseLights.Add(lg);
            }
        }

        static Transform Anchor(Transform root, string name, Vector3 pos, float yRot)
        {
            var t = new GameObject(name).transform;
            t.SetParent(root, false);
            t.localPosition = pos;
            t.localRotation = Quaternion.Euler(0, yRot, 0);
            return t;
        }

        static GameObject FurnitureSofa(Transform root)
        {
            var g = new GameObject("Sofa"); g.transform.SetParent(root, false);
            var sb = new StaticBatch();
            var fab = MaterialLibrary.Fabric(new Color(0.45f, 0.3f, 0.2f));
            sb.Box(fab, new Vector3(-11.4f, 0.55f, -5.5f), new Vector3(0.8f, 0.5f, 2.4f), 0, true);
            sb.Box(fab, new Vector3(-11.75f, 0.95f, -5.5f), new Vector3(0.2f, 0.6f, 2.4f));
            sb.Box(MaterialLibrary.Wood, new Vector3(-9.8f, 0.5f, -5.5f), new Vector3(0.9f, 0.05f, 1.2f), 0, true);  // teapoy
            sb.Finish(g.transform, "Mesh");
            Anchor(g.transform, "SofaSeat", new Vector3(-11.3f, 0.75f, -5.5f), 90f).gameObject.AddComponent<SitPoint>();
            return g;
        }

        static GameObject FurnitureTv(Transform root)
        {
            var g = new GameObject("TV"); g.transform.SetParent(root, false);
            var sb = new StaticBatch();
            sb.Box(MaterialLibrary.Wood, new Vector3(3.6f, 0.4f, -5.5f), new Vector3(0.5f, 0.8f, 1.8f), 0, true);
            sb.Box(MaterialLibrary.Flat(new Color(0.05f, 0.05f, 0.06f)), new Vector3(3.75f, 1.35f, -5.5f), new Vector3(0.06f, 0.75f, 1.3f));
            sb.Finish(g.transform, "Mesh");
            return g;
        }

        static GameObject FurnitureDining(Transform root)
        {
            var g = new GameObject("Dining"); g.transform.SetParent(root, false);
            var sb = new StaticBatch();
            var w = MaterialLibrary.Wood;
            sb.Box(w, new Vector3(-2f, 0.75f, -1.5f), new Vector3(1.8f, 0.06f, 1f), 0, true);
            for (int i = 0; i < 4; i++) sb.Box(w, new Vector3(-2.8f + (i % 2) * 1.6f, 0.37f, -1.9f + (i / 2) * 0.8f), new Vector3(0.06f, 0.74f, 0.06f));
            for (int i = 0; i < 4; i++) sb.Box(w, new Vector3(-2.5f + (i % 2) * 1f, 0.45f, -2.4f + (i / 2) * 1.8f), new Vector3(0.45f, 0.05f, 0.45f));
            sb.Finish(g.transform, "Mesh");
            Anchor(g.transform, "DiningSeat", new Vector3(-2.5f, 0.5f, -2.4f), 0f).gameObject.AddComponent<SitPoint>();
            return g;
        }

        // ---------------- Garage / machinery shed, store rooms, water tank ----------------
        static void BuildGarageAndStores(Transform world, WorldRefs refs)
        {
            var root = new GameObject("FarmYard").transform;
            root.SetParent(world, false);
            var sb = new StaticBatch();
            var steelPost = MaterialLibrary.Metal(new Color(0.35f, 0.35f, 0.38f));
            var brick = MaterialLibrary.Brick;
            var concrete = MaterialLibrary.Concrete;

            // Machinery shed (garage): tin roof on steel posts, brick back wall.
            sb.Box(concrete, new Vector3(22f, 0.05f, -5f), new Vector3(12f, 0.1f, 14f), 0, true);
            foreach (float x in new[] { 16.2f, 22f, 27.8f })
                foreach (float z in new[] { -11.8f, 1.8f })
                    sb.Box(steelPost, new Vector3(x, 2.1f, z), new Vector3(0.15f, 4.2f, 0.15f), 0, true);
            sb.Wall(brick, new Vector2(15.8f, 2f), new Vector2(28.2f, 2f), 0f, 3.6f, 0.25f);
            sb.Wall(brick, new Vector2(28.2f, 2f), new Vector2(28.2f, -6f), 0f, 3.6f, 0.25f);
            sb.Box(MaterialLibrary.TinRoof, new Vector3(22f, 4.3f, -5f), new Vector3(13f, 0.08f, 15f), 0);
            WorldBuilder.Sign(root, "MACHINERY SHED", new Vector3(22f, 3.8f, -11.9f), 0f, new Color(0.15f, 0.3f, 0.55f), Color.white, 3.6f);
            // Implement rack & diesel drum
            sb.Box(MaterialLibrary.Wood, new Vector3(26.8f, 0.6f, -1f), new Vector3(2f, 1.2f, 0.6f), 0, true);
            refs.implementRack = Anchor(root, "ImplementRack", new Vector3(26.2f, 1f, -1.8f), 0f);
            sb.Cylinder(MaterialLibrary.Flat(new Color(0.15f, 0.35f, 0.65f)), new Vector3(17.2f, 0f, 0.8f), 0.3f, 0.3f, 0.9f);
            refs.dieselDrum = Anchor(root, "DieselDrum", new Vector3(17.2f, 0.6f, 0.2f), 0f);
            refs.tractorHome = new Vector3(21f, 0.7f, -5f);

            // Store building: fertilizer & pesticide store (south room), crop store (north room).
            var storeWall = MaterialLibrary.Plaster(new Color(0.85f, 0.82f, 0.75f));
            sb.Box(concrete, new Vector3(-22f, 0.1f, 0f), new Vector3(10.4f, 0.2f, 12.4f), 0, true);
            sb.Wall(storeWall, new Vector2(-27f, -6f), new Vector2(-17f, -6f), 0.2f, 3.2f, 0.25f);
            sb.Wall(storeWall, new Vector2(-27f, 6f), new Vector2(-17f, 6f), 0.2f, 3.2f, 0.25f);
            sb.Wall(storeWall, new Vector2(-27f, -6f), new Vector2(-27f, 6f), 0.2f, 3.2f, 0.25f);
            sb.Wall(storeWall, new Vector2(-27f, 0f), new Vector2(-17f, 0f), 0.2f, 3.2f, 0.2f);
            WorldBuilder.WallWithDoors(sb, storeWall, new Vector2(-17f, -6f), new Vector2(-17f, 6f), 0.2f, 3.2f, 0.25f, 2.3f, 3f, 1.6f, 9f, 1.6f);
            sb.Box(MaterialLibrary.TinRoof, new Vector3(-22f, 3.35f, 0f), new Vector3(10.8f, 0.08f, 12.8f), 0);
            WorldBuilder.Door(root, new Vector3(-17f, 0.2f, -3.8f), -90f, 1.6f, 2.3f, MaterialLibrary.Metal(new Color(0.3f, 0.45f, 0.35f)));
            WorldBuilder.Door(root, new Vector3(-17f, 0.2f, 2.2f), -90f, 1.6f, 2.3f, MaterialLibrary.Metal(new Color(0.3f, 0.45f, 0.35f)));
            WorldBuilder.Sign(root, "FERTILIZER STORE", new Vector3(-16.8f, 2.8f, -3f), 90f, new Color(0.2f, 0.45f, 0.25f), Color.white, 2.8f);
            WorldBuilder.Sign(root, "CROP STORE", new Vector3(-16.8f, 2.8f, 3f), 90f, new Color(0.7f, 0.45f, 0.1f), Color.white, 2.4f);
            refs.fertStoreDoor = Anchor(root, "FertStoreDoor", new Vector3(-17.6f, 1f, -3f), -90f);
            refs.cropStoreDoor = Anchor(root, "CropStoreDoor", new Vector3(-17.6f, 1f, 3f), -90f);
            refs.fertStoreInside = Anchor(root, "FertStoreInside", new Vector3(-22f, 0.2f, -3f), 0f);
            refs.cropStoreInside = Anchor(root, "CropStoreInside", new Vector3(-22f, 0.2f, 3f), 0f);

            // Overhead water tank
            foreach (var o in new[] { new Vector2(-1, -1), new Vector2(1, -1), new Vector2(-1, 1), new Vector2(1, 1) })
                sb.Box(concrete, new Vector3(-22f + o.x * 1.4f, 3f, 14f + o.y * 1.4f), new Vector3(0.3f, 6f, 0.3f), 0, true);
            sb.Cylinder(MaterialLibrary.Flat(new Color(0.12f, 0.12f, 0.12f)), new Vector3(-22f, 6f, 14f), 2.1f, 2.1f, 2.6f, 16);   // black plastic tank
            sb.Cylinder(steelPost, new Vector3(-20.3f, 0f, 14f), 0.05f, 0.05f, 7f);
            // Cattle shed with a pair of bullocks' manger (decor) and hay stack
            sb.Box(MaterialLibrary.TinRoof, new Vector3(-24f, 2.6f, 30f), new Vector3(8f, 0.08f, 5f), 0);
            foreach (float x in new[] { -27.8f, -20.2f }) foreach (float z in new[] { 27.7f, 32.3f }) sb.Box(MaterialLibrary.Wood, new Vector3(x, 1.3f, z), new Vector3(0.15f, 2.6f, 0.15f), 0, true);
            sb.Mesh(MaterialLibrary.Get("hay", new Color(0.78f, 0.66f, 0.35f), 0.05f), ProcMesh.Lumpy(4), new Vector3(-31f, 1.4f, 26f), Quaternion.identity, new Vector3(4f, 3.6f, 4f));
            sb.Finish(root, "Mesh");
        }
    }
}
