using UnityEngine;

namespace Grameen
{
    /// <summary>The village east of the farm: market yard, fruit trading centre, oil
    /// palm collection centre, shops, bank, workshop, fuel pump, temple and houses.</summary>
    public static class VillageBuilder
    {
        public static void Build(Transform world, WorldRefs refs)
        {
            var root = new GameObject("Village").transform;
            root.SetParent(world, false);
            var sb = new StaticBatch();
            var props = new StaticBatch(Layers.Props);
            float rz = WorldBuilder.VillageRoadZ;

            WorldBuilder.Patch(root, "MarketGround", MaterialLibrary.Concrete, 325f, rz - 48f, 480f, rz - 5f, 0.05f);
            WorldBuilder.Patch(root, "ShopFront", MaterialLibrary.Murram, 325f, rz + 5f, 510f, rz + 14f, 0.06f);

            // ---- South side: trading yards (open sheds) ----
            refs.fruitCentre = Shed(root, sb, new Vector3(345f, 0, rz - 22f), 22f, 14f, "FRUIT TRADING CENTRE", new Color(0.85f, 0.45f, 0.1f));
            for (int i = 0; i < 24; i++) // mosambi crates
                props.Box(MaterialLibrary.Flat(i % 3 == 0 ? new Color(0.55f, 0.65f, 0.2f) : new Color(0.8f, 0.7f, 0.2f)), new Vector3(338f + (i % 6) * 1.1f, 0.25f + (i / 12) * 0.5f, rz - 26f + (i / 6 % 2) * 0.8f), new Vector3(1f, 0.5f, 0.7f));
            refs.marketYard = Shed(root, sb, new Vector3(385f, 0, rz - 24f), 30f, 18f, "AGRICULTURAL MARKET YARD", new Color(0.2f, 0.45f, 0.25f));
            for (int i = 0; i < 30; i++) // grain bags
                props.Box(MaterialLibrary.Fabric(new Color(0.85f, 0.82f, 0.7f)), new Vector3(375f + (i % 10) * 0.9f, 0.2f + (i / 10) * 0.35f, rz - 30f), new Vector3(0.8f, 0.35f, 0.5f));
            refs.oilPalmCentre = Shed(root, sb, new Vector3(432f, 0, rz - 22f), 20f, 14f, "OIL PALM COLLECTION CENTRE", new Color(0.6f, 0.15f, 0.1f));
            sb.Box(MaterialLibrary.Metal(new Color(0.3f, 0.3f, 0.32f)), new Vector3(432f, 0.12f, rz - 9f), new Vector3(4f, 0.24f, 10f), 0, true); // weighbridge
            for (int i = 0; i < 18; i++)
                props.Sphere(MaterialLibrary.Flat(new Color(0.45f, 0.08f, 0.05f)), new Vector3(438f + (i % 6) * 0.7f, 0.35f + (i / 6) * 0.4f, rz - 26f), 0.4f, 1, 0.25f, i);

            // ---- North side: shops along the road ----
            refs.fertShop = Shop(root, sb, new Vector3(340f, 0, rz + 16f), "FERTILIZERS & PESTICIDES", new Color(0.2f, 0.5f, 0.25f), new Color(0.95f, 0.92f, 0.8f));
            refs.dealership = Shop(root, sb, new Vector3(368f, 0, rz + 18f), "KISAN TRACTORS", new Color(0.75f, 0.1f, 0.1f), new Color(0.9f, 0.9f, 0.92f), 18f);
            TractorModel.Static(root, new Vector3(368f, 0.3f, rz + 9.5f), 90f, new Color(0.15f, 0.3f, 0.65f));
            refs.workshop = Shop(root, sb, new Vector3(394f, 0, rz + 16f), "SRI SAI REPAIR WORKS", new Color(0.3f, 0.3f, 0.35f), new Color(0.7f, 0.68f, 0.6f));
            refs.bank = Shop(root, sb, new Vector3(418f, 0, rz + 17f), "GRAMEENA BANK", new Color(0.15f, 0.25f, 0.55f), new Color(0.92f, 0.92f, 0.9f), 16f);
            refs.fuelPump = FuelStation(root, sb, new Vector3(444f, 0, rz + 14f));
            refs.kirana = Shop(root, sb, new Vector3(474f, 0, rz + 16f), "LAXMI KIRANA STORE", new Color(0.85f, 0.55f, 0.1f), new Color(0.95f, 0.85f, 0.75f), 10f);
            refs.labourAdda = Anchor(root, "LabourAdda", new Vector3(490f, 0.8f, rz + 8f));
            // Tea stall & village meeting platform under a banyan (raccha banda)
            sb.Box(MaterialLibrary.Stone, new Vector3(492f, 0.3f, rz + 18f), new Vector3(9f, 0.6f, 9f), 0, true);
            var trunk = new StaticBatch();
            WorldBuilder.BroadTree(trunk, props, MaterialLibrary.Leaf(new Color(0.18f, 0.33f, 0.12f)), new Vector3(492f, 0.6f, rz + 18f), 2f, 3);
            trunk.Finish(root, "BanyanTrunk");
            WorldBuilder.Sign(root, "LABOUR ADDA / TEA", new Vector3(490f, 2f, rz + 9.8f), 0f, new Color(0.5f, 0.3f, 0.15f), Color.white, 2.6f);

            // ---- Temple ----
            var white = MaterialLibrary.Plaster(new Color(0.96f, 0.95f, 0.9f));
            var ochre = MaterialLibrary.Plaster(new Color(0.9f, 0.6f, 0.2f));
            sb.Box(MaterialLibrary.Stone, new Vector3(525f, 0.4f, rz + 40f), new Vector3(12f, 0.8f, 12f), 0, true);
            sb.Box(white, new Vector3(525f, 2.4f, rz + 42f), new Vector3(6f, 3.2f, 6f), 0, true);
            for (int i = 0; i < 4; i++) sb.Box(i % 2 == 0 ? ochre : white, new Vector3(525f, 4.4f + i * 0.9f, rz + 42f), new Vector3(5f - i * 1.1f, 0.9f, 5f - i * 1.1f));
            sb.Sphere(MaterialLibrary.Metal(new Color(0.85f, 0.65f, 0.2f)), new Vector3(525f, 8.2f, rz + 42f), 0.4f, 1);
            sb.Cylinder(MaterialLibrary.Metal(new Color(0.85f, 0.65f, 0.2f)), new Vector3(525f, 0.8f, rz + 36f), 0.12f, 0.08f, 7f); // dhwaja stambham

            // ---- Village houses (Telangana colours) ----
            var rnd = new System.Random(7);
            Color[] colours = { new Color(0.95f, 0.75f, 0.8f), new Color(0.6f, 0.8f, 0.95f), new Color(0.95f, 0.9f, 0.55f), new Color(0.75f, 0.92f, 0.75f), new Color(0.95f, 0.95f, 0.92f), new Color(0.85f, 0.65f, 0.95f) };
            for (int i = 0; i < 34; i++)
            {
                float x = 330f + (i % 9) * 22f + (float)rnd.NextDouble() * 6f;
                float z = rz + 34f + (i / 9) * 20f + (float)rnd.NextDouble() * 5f;
                if (x > 515f && z < rz + 50f) continue;
                if (Mathf.Abs(x - 457f) < 6f) x += 9f;
                float w = 7f + (float)rnd.NextDouble() * 3f, d = 6f + (float)rnd.NextDouble() * 2f, h = 3f;
                var wall = MaterialLibrary.Plaster(colours[rnd.Next(colours.Length)]);
                sb.Box(wall, new Vector3(x, h * 0.5f, z), new Vector3(w, h, d), 0, true);
                if (rnd.NextDouble() < 0.5)
                    sb.Box(MaterialLibrary.Concrete, new Vector3(x, h + 0.1f, z), new Vector3(w + 0.4f, 0.2f, d + 0.4f));
                else
                {   // country tile roof
                    sb.Box(MaterialLibrary.Get("tiles", new Color(0.62f, 0.3f, 0.2f), 0.1f), new Vector3(x, h + 0.6f, z - d * 0.25f), new Vector3(w + 0.6f, 0.12f, d * 0.6f), 0);
                    sb.Box(MaterialLibrary.Get("tiles", new Color(0.62f, 0.3f, 0.2f), 0.1f), new Vector3(x, h + 0.6f, z + d * 0.25f), new Vector3(w + 0.6f, 0.12f, d * 0.6f), 0);
                }
                sb.Box(MaterialLibrary.Wood, new Vector3(x, 1.05f, z - d * 0.5f - 0.02f), new Vector3(1f, 2.1f, 0.05f));
                refs.villageWalkPoints.Add(new Vector3(x, 0, z - d * 0.5f - 2f));
            }
            sb.Finish(root, "Mesh");
            props.Finish(root, "Props");
        }

        static Transform Anchor(Transform root, string name, Vector3 p)
        {
            var t = new GameObject(name).transform;
            t.SetParent(root, false);
            t.localPosition = p;
            return t;
        }

        /// <summary>Open steel shed with a raised platform; returns the trader's counter.</summary>
        static Transform Shed(Transform root, StaticBatch sb, Vector3 c, float w, float d, string label, Color signColour)
        {
            var post = MaterialLibrary.Metal(new Color(0.4f, 0.4f, 0.42f));
            sb.Box(MaterialLibrary.Concrete, c + new Vector3(0, 0.25f, 0), new Vector3(w, 0.5f, d), 0, true);
            for (float x = -w * 0.5f + 0.3f; x <= w * 0.5f; x += w / 4f)
                foreach (float z in new[] { -d * 0.5f + 0.3f, d * 0.5f - 0.3f })
                    sb.Box(post, c + new Vector3(x, 3f, z), new Vector3(0.2f, 5f, 0.2f), 0, true);
            sb.Box(MaterialLibrary.TinRoof, c + new Vector3(0, 5.6f, 0), new Vector3(w + 1f, 0.1f, d + 1f), 0);
            sb.Box(MaterialLibrary.Wood, c + new Vector3(-w * 0.3f, 1f, d * 0.5f - 2f), new Vector3(2.5f, 0.9f, 0.8f), 0, true); // counter
            WorldBuilder.Sign(root, label, c + new Vector3(0, 6.3f, d * 0.5f + 0.6f), 180f, signColour, Color.white, Mathf.Min(w - 1f, 9f));
            var a = Anchor(root, "Counter", c + new Vector3(-w * 0.3f, 1f, d * 0.5f - 0.8f));
            return a;
        }

        /// <summary>Closed shop with shutter front facing the road (south).</summary>
        static Transform Shop(Transform root, StaticBatch sb, Vector3 c, string label, Color sign, Color wall, float w = 12f)
        {
            float d = 8f, h = 4f;
            var m = MaterialLibrary.Plaster(wall);
            sb.Box(MaterialLibrary.Concrete, c + new Vector3(0, 0.15f, 0), new Vector3(w + 1f, 0.3f, d + 1f), 0, true);
            sb.Wall(m, new Vector2(c.x - w * 0.5f, c.z + d * 0.5f), new Vector2(c.x + w * 0.5f, c.z + d * 0.5f), 0.3f, h, 0.25f);
            sb.Wall(m, new Vector2(c.x - w * 0.5f, c.z - d * 0.5f), new Vector2(c.x - w * 0.5f, c.z + d * 0.5f), 0.3f, h, 0.25f);
            sb.Wall(m, new Vector2(c.x + w * 0.5f, c.z - d * 0.5f), new Vector2(c.x + w * 0.5f, c.z + d * 0.5f), 0.3f, h, 0.25f);
            WorldBuilder.WallWithDoors(sb, m, new Vector2(c.x - w * 0.5f, c.z - d * 0.5f), new Vector2(c.x + w * 0.5f, c.z - d * 0.5f), 0.3f, h, 0.25f, 2.8f, w * 0.5f, w * 0.6f);
            sb.Box(MaterialLibrary.Concrete, c + new Vector3(0, h + 0.1f, 0), new Vector3(w + 0.5f, 0.2f, d + 0.5f), 0, true);
            sb.Box(MaterialLibrary.TinRoof, c + new Vector3(0, 3.35f, -d * 0.5f), new Vector3(w * 0.6f, 1f, 0.1f)); // rolled-up shutter
            sb.Box(MaterialLibrary.Wood, c + new Vector3(0, 0.75f, -d * 0.5f + 1.6f), new Vector3(w * 0.5f, 0.9f, 0.7f), 0, true); // counter
            sb.Box(MaterialLibrary.Wood, c + new Vector3(0, 1.6f, d * 0.5f - 0.5f), new Vector3(w * 0.8f, 2.4f, 0.5f));          // shelves
            WorldBuilder.Sign(root, label, c + new Vector3(0, h - 0.2f, -d * 0.5f - 0.2f), 0f, sign, Color.white, Mathf.Min(w * 0.9f, 8f));
            return Anchor(root, "Counter", c + new Vector3(0, 1f, -d * 0.5f - 0.6f));
        }

        static Transform FuelStation(Transform root, StaticBatch sb, Vector3 c)
        {
            sb.Box(MaterialLibrary.Concrete, c + new Vector3(0, 0.1f, -2f), new Vector3(14f, 0.2f, 10f), 0, true);
            foreach (float x in new[] { -5f, 5f }) sb.Box(MaterialLibrary.Metal(new Color(0.9f, 0.9f, 0.9f)), c + new Vector3(x, 2.5f, -2f), new Vector3(0.4f, 5f, 0.4f), 0, true);
            sb.Box(MaterialLibrary.Flat(new Color(0.1f, 0.35f, 0.7f)), c + new Vector3(0, 5.2f, -2f), new Vector3(13f, 0.5f, 7f));
            sb.Box(MaterialLibrary.Flat(new Color(0.95f, 0.75f, 0.1f)), c + new Vector3(0, 0.9f, -2f), new Vector3(1f, 1.6f, 0.6f), 0, true);
            WorldBuilder.Sign(root, "FUEL", c + new Vector3(0, 4.6f, -5.6f), 0f, new Color(0.1f, 0.35f, 0.7f), Color.white, 2f);
            return Anchor(root, "FuelCounter", c + new Vector3(0, 1f, -3.2f));
        }
    }
}
