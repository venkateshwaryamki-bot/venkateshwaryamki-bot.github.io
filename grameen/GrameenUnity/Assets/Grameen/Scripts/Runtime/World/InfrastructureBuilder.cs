using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Borewells and pump houses, drip lines, valve boxes, the canal with
    /// field gates, the open well, the transformer and power lines.</summary>
    public static class InfrastructureBuilder
    {
        public const float CanalZ = -207f;

        public static void Build(Transform world, WorldRefs refs)
        {
            var root = new GameObject("Infrastructure").transform;
            root.SetParent(world, false);
            var sb = new StaticBatch();
            var props = new StaticBatch(Layers.Props);

            // Pump houses
            refs.palmPumpPanel = PumpHouse(root, sb, new Vector3(190f, 0, 60f), "OIL PALM BOREWELL", out refs.palmCisternWater);
            refs.mosambiPumpPanel = PumpHouse(root, sb, new Vector3(172f, 0, -6f), "MOSAMBI BOREWELL", out refs.mosambiCisternWater);
            refs.palmValveWest = ValveBox(root, props, new Vector3(183f, 0, 56.5f));
            refs.palmValveEast = ValveBox(root, props, new Vector3(197f, 0, 56.5f));
            refs.mosambiValve = ValveBox(root, props, new Vector3(167f, 0, -1f));

            // Transformer (DTR) on a plinth feeding the pumps - a fixture of every Telangana farm.
            var metal = MaterialLibrary.Metal(new Color(0.45f, 0.5f, 0.45f));
            sb.Box(MaterialLibrary.Concrete, new Vector3(178f, 0.6f, 50f), new Vector3(2.4f, 1.2f, 2.4f), 0, true);
            sb.Box(metal, new Vector3(178f, 2f, 50f), new Vector3(1.2f, 1.6f, 0.9f), 0, true);
            for (int i = -1; i <= 1; i++) sb.Cylinder(MaterialLibrary.Flat(new Color(0.6f, 0.3f, 0.2f)), new Vector3(178f + i * 0.35f, 2.8f, 50f), 0.06f, 0.04f, 0.5f, 6);

            // Drip laterals along every tree row (black LLDPE pipe).
            var pipe = MaterialLibrary.Flat(new Color(0.06f, 0.06f, 0.06f));
            for (int row = 0; row < FarmLayout.MosambiRows; row++)
            {
                float z = FarmLayout.MosambiOriginZ + row * FarmLayout.MosambiSpacingZ;
                props.Box(pipe, new Vector3(FarmLayout.MosambiOriginX + (FarmLayout.MosambiCols - 1) * FarmLayout.MosambiSpacingX * 0.5f, 0.06f, z), new Vector3(FarmLayout.MosambiCols * FarmLayout.MosambiSpacingX, 0.04f, 0.04f));
            }
            props.Box(pipe, new Vector3(165f, 0.06f, 0f), new Vector3(0.06f, 0.06f, 90f));
            for (int row = 0; row < FarmLayout.PalmRows; row++)
            {
                float z = FarmLayout.PalmOriginZ + row * FarmLayout.PalmRowSpacing;
                props.Box(pipe, new Vector3(FarmLayout.PalmOriginX + FarmLayout.PalmCols * FarmLayout.PalmSpacing * 0.5f, 0.06f, z), new Vector3(FarmLayout.PalmCols * FarmLayout.PalmSpacing, 0.05f, 0.05f));
            }
            props.Box(pipe, new Vector3(100f, 0.07f, 57f), new Vector3(215f, 0.07f, 0.07f));

            // Canal (raised distributary) along the south of the leased land.
            var bank = MaterialLibrary.Get("canalbank", Color.white, 0.05f, MaterialLibrary.Noise("canalbank", new Color(0.5f, 0.45f, 0.35f), new Color(0.62f, 0.58f, 0.46f), 10f), new Vector2(40, 1));
            sb.Box(bank, new Vector3(-118f, 0.45f, CanalZ - 1.6f), new Vector3(240f, 0.9f, 1.2f), 0, true);
            sb.Box(bank, new Vector3(-118f, 0.45f, CanalZ + 1.6f), new Vector3(240f, 0.9f, 1.2f), 0, true);
            sb.Box(MaterialLibrary.Concrete, new Vector3(-118f, 0.08f, CanalZ), new Vector3(240f, 0.16f, 2f));
            refs.canalWater = ProcMesh.Make("CanalWater", root, ProcMesh.Quad, MaterialLibrary.Water, new Vector3(-118f, 0.6f, CanalZ), new Vector3(240f, 1f, 2f));
            refs.canalMainGate = Gate(root, sb, new Vector3(-6f, 0, CanalZ));
            WorldBuilder.Sign(root, "CANAL MAIN GATE", new Vector3(-6f, 2.2f, CanalZ + 2.4f), 180f, new Color(0.3f, 0.3f, 0.6f), Color.white, 2.6f);

            // Field gates: one per leased plot, fed by field channels from the canal.
            foreach (var plotIndex in new[] { 0, 1, 2, 3, 4, 5 })
            {
                int cx = plotIndex % 3, cz = plotIndex / 3;
                float px = FarmLayout.LeasedOriginX + cx * (FarmLayout.PlotSizeX + 2f);
                float pz = FarmLayout.LeasedOriginZ + cz * (FarmLayout.PlotSizeZ + 2f);
                Vector3 gatePos = new Vector3(px + 6f, 0, pz - 1.6f);
                if (cz == 1)
                {
                    // field channel runs north along the plot boundary
                    sb.Box(MaterialLibrary.Murram, new Vector3(px - 1f, 0.12f, (CanalZ + pz) * 0.5f), new Vector3(0.9f, 0.24f, pz - CanalZ));
                    gatePos = new Vector3(px + 1f, 0, pz - 0.6f);
                }
                refs.plotGates.Add(Gate(root, props, gatePos));
            }

            // Open well with a stone parapet and a small pump room.
            var stone = MaterialLibrary.Stone;
            for (int i = 0; i < 16; i++)
            {
                float a = i / 16f * Mathf.PI * 2f;
                sb.Box(stone, new Vector3(-226f + Mathf.Cos(a) * 3.2f, 0.45f, -130f + Mathf.Sin(a) * 3.2f), new Vector3(0.6f, 0.9f, 1.35f), -a * Mathf.Rad2Deg, true);
            }
            ProcMesh.Make("WellShaft", root, ProcMesh.Disc, MaterialLibrary.Flat(new Color(0.05f, 0.06f, 0.05f)), new Vector3(-226f, 0.06f, -130f), new Vector3(6f, 1f, 6f));
            refs.openWellWater = ProcMesh.Make("WellWater", root, ProcMesh.Disc, MaterialLibrary.Water, new Vector3(-226f, 0.1f, -130f), new Vector3(5.8f, 1f, 5.8f));
            sb.Box(MaterialLibrary.Brick, new Vector3(-233f, 1.2f, -130f), new Vector3(3f, 2.4f, 3f), 0, true);
            sb.Box(MaterialLibrary.TinRoof, new Vector3(-233f, 2.5f, -130f), new Vector3(3.4f, 0.08f, 3.4f));
            refs.openWellPanel = Anchor(root, "WellPanel", new Vector3(-231.2f, 1.2f, -130f), 90f);
            sb.Box(MaterialLibrary.Metal(new Color(0.2f, 0.35f, 0.6f)), new Vector3(-231.45f, 1.3f, -130f), new Vector3(0.12f, 0.7f, 0.5f));
            refs.leasedWellValve = refs.openWellPanel;
            WorldBuilder.Sign(root, "OPEN WELL", new Vector3(-226f, 1.8f, -126.4f), 180f, new Color(0.3f, 0.3f, 0.6f), Color.white, 2f);

            // Power line along the village road and to the pump houses.
            var pole = MaterialLibrary.Concrete;
            var cable = MaterialLibrary.Flat(new Color(0.08f, 0.08f, 0.08f));
            for (float x = -320f; x < 590f; x += 40f)
            {
                props.Box(pole, new Vector3(x, 4.5f, WorldBuilder.VillageRoadZ + 7f), new Vector3(0.22f, 9f, 0.22f), 0, true);
                props.Box(pole, new Vector3(x, 8.6f, WorldBuilder.VillageRoadZ + 7f), new Vector3(0.1f, 0.1f, 1.6f));
            }
            for (int w = -1; w <= 1; w++)
                props.Box(cable, new Vector3(135f, 8.45f, WorldBuilder.VillageRoadZ + 7f + w * 0.7f), new Vector3(910f, 0.025f, 0.025f));
            for (float z = -56f; z < 50f; z += 40f) props.Box(pole, new Vector3(178f, 4.5f, z), new Vector3(0.22f, 9f, 0.22f), 0, true);
            props.Box(cable, new Vector3(178f, 8.5f, -7f), new Vector3(0.025f, 0.025f, 114f));

            sb.Finish(root, "Mesh");
            props.Finish(root, "Props");
        }

        static Transform Anchor(Transform root, string name, Vector3 pos, float yRot)
        {
            var t = new GameObject(name).transform;
            t.SetParent(root, false);
            t.localPosition = pos;
            t.localRotation = Quaternion.Euler(0, yRot, 0);
            return t;
        }

        /// <summary>Small brick pump room with a starter panel, borewell casing and a
        /// delivery cistern that visibly fills while the pump runs.</summary>
        static Transform PumpHouse(Transform root, StaticBatch sb, Vector3 c, string label, out GameObject cisternWater)
        {
            var brick = MaterialLibrary.Brick;
            sb.Box(MaterialLibrary.Concrete, c + new Vector3(0, 0.1f, 0), new Vector3(3.6f, 0.2f, 3.6f), 0, true);
            sb.Wall(brick, new Vector2(c.x - 1.5f, c.z - 1.5f), new Vector2(c.x + 1.5f, c.z - 1.5f), 0.2f, 2.6f, 0.2f);
            sb.Wall(brick, new Vector2(c.x - 1.5f, c.z + 1.5f), new Vector2(c.x + 1.5f, c.z + 1.5f), 0.2f, 2.6f, 0.2f);
            sb.Wall(brick, new Vector2(c.x + 1.5f, c.z - 1.5f), new Vector2(c.x + 1.5f, c.z + 1.5f), 0.2f, 2.6f, 0.2f);
            WorldBuilder.WallWithDoors(sb, brick, new Vector2(c.x - 1.5f, c.z - 1.5f), new Vector2(c.x - 1.5f, c.z + 1.5f), 0.2f, 2.6f, 0.2f, 2f, 1.5f, 1.1f);
            sb.Box(MaterialLibrary.Concrete, c + new Vector3(0, 2.7f, 0), new Vector3(3.6f, 0.15f, 3.6f), 0, true);
            // Starter panel on the back wall
            sb.Box(MaterialLibrary.Metal(new Color(0.75f, 0.72f, 0.65f)), c + new Vector3(1.3f, 1.4f, 0), new Vector3(0.2f, 0.8f, 0.6f));
            // Borewell casing and delivery pipe into the cistern
            var pvc = MaterialLibrary.Flat(new Color(0.85f, 0.85f, 0.82f));
            sb.Cylinder(pvc, c + new Vector3(3f, 0f, 0f), 0.12f, 0.12f, 0.7f);
            sb.Box(pvc, c + new Vector3(3f, 0.75f, 1.2f), new Vector3(0.12f, 0.12f, 2.4f));
            sb.Box(MaterialLibrary.Concrete, c + new Vector3(3f, 0.35f, 3f), new Vector3(2.2f, 0.7f, 1.4f), 0, true);
            cisternWater = ProcMesh.Make("CisternWater", root, ProcMesh.Quad, MaterialLibrary.Water, c + new Vector3(3f, 0.62f, 3f), new Vector3(1.9f, 1f, 1.1f));
            WorldBuilder.Sign(root, label, c + new Vector3(0, 3.2f, -1.9f), 0f, new Color(0.15f, 0.3f, 0.55f), Color.white, 3.4f);
            return Anchor(root, "PumpPanel", c + new Vector3(0.9f, 1.2f, 0), -90f);
        }

        static Transform ValveBox(Transform root, StaticBatch sb, Vector3 p)
        {
            sb.Box(MaterialLibrary.Concrete, p + new Vector3(0, 0.25f, 0), new Vector3(0.8f, 0.5f, 0.8f), 0, true);
            sb.Cylinder(MaterialLibrary.Metal(new Color(0.15f, 0.35f, 0.65f)), p + new Vector3(0, 0.5f, 0), 0.08f, 0.08f, 0.35f);
            sb.Cylinder(MaterialLibrary.Flat(new Color(0.75f, 0.1f, 0.1f)), p + new Vector3(0, 0.85f, 0), 0.2f, 0.2f, 0.05f, 12);
            return Anchor(root, "Valve", p + Vector3.up * 0.8f, 0f);
        }

        static Transform Gate(Transform root, StaticBatch sb, Vector3 p)
        {
            sb.Box(MaterialLibrary.Concrete, p + new Vector3(-0.6f, 0.6f, 0), new Vector3(0.3f, 1.2f, 0.4f), 0, true);
            sb.Box(MaterialLibrary.Concrete, p + new Vector3(0.6f, 0.6f, 0), new Vector3(0.3f, 1.2f, 0.4f), 0, true);
            sb.Box(MaterialLibrary.Metal(new Color(0.4f, 0.4f, 0.42f)), p + new Vector3(0, 1.25f, 0), new Vector3(1.5f, 0.1f, 0.1f));
            sb.Cylinder(MaterialLibrary.Flat(new Color(0.85f, 0.65f, 0.1f)), p + new Vector3(0, 1.3f, 0), 0.03f, 0.03f, 0.5f, 6);
            var shutter = ProcMesh.Make("Shutter", root, ProcMesh.Box, MaterialLibrary.Metal(new Color(0.35f, 0.33f, 0.3f)), p + new Vector3(0, 0.45f, 0), new Vector3(0.95f, 0.8f, 0.06f));
            var a = Anchor(root, "Gate", p + Vector3.up * 0.9f, 0f);
            shutter.transform.SetParent(a, true);
            return a;
        }
    }
}
