using UnityEngine;

namespace Grameen
{
    /// <summary>Procedural humanoid (player, workers, traders) with code-driven walk,
    /// work, sit and idle animation. A placeholder for a rigged, mo-capped character:
    /// swap the visuals, keep the same SetSpeed/SetWorking API.</summary>
    public class CharacterRig : MonoBehaviour
    {
        public struct Outfit
        {
            public Color skin, top, bottom, head;
            public bool saree, turban, cap;
        }

        public static readonly Outfit[] PlayerOutfits =
        {
            new Outfit { skin = new Color(0.55f, 0.38f, 0.26f), top = new Color(0.93f, 0.93f, 0.9f), bottom = new Color(0.95f, 0.95f, 0.93f), head = new Color(0.08f, 0.07f, 0.06f) },               // white kurta + dhoti
            new Outfit { skin = new Color(0.55f, 0.38f, 0.26f), top = new Color(0.2f, 0.35f, 0.6f), bottom = new Color(0.22f, 0.22f, 0.25f), head = new Color(0.08f, 0.07f, 0.06f), cap = true },        // blue shirt + trousers
            new Outfit { skin = new Color(0.55f, 0.38f, 0.26f), top = new Color(0.85f, 0.55f, 0.2f), bottom = new Color(0.9f, 0.88f, 0.8f), head = new Color(0.9f, 0.9f, 0.85f), turban = true },       // saffron shirt + lungi + towel turban
            new Outfit { skin = new Color(0.55f, 0.38f, 0.26f), top = new Color(0.25f, 0.45f, 0.3f), bottom = new Color(0.3f, 0.25f, 0.2f), head = new Color(0.08f, 0.07f, 0.06f) },                  // green check shirt
        };

        Transform hips, torso, head, armL, armR, legL, legR, foreArmL, foreArmR;
        Renderer topR, bottomR, headwearR;
        GameObject headwear;
        float phase, speed, workBlend, sitBlend;
        bool working, sitting;
        float scale = 1f;

        public static CharacterRig Build(Transform parent, Outfit o, float height = 1.72f)
        {
            var root = new GameObject("Rig");
            root.transform.SetParent(parent, false);
            var rig = root.AddComponent<CharacterRig>();
            rig.Construct(o, height / 1.72f);
            return rig;
        }

        void Construct(Outfit o, float s)
        {
            scale = s;
            var skin = MaterialLibrary.Fabric(o.skin);
            var top = MaterialLibrary.Fabric(o.top);
            var bottom = MaterialLibrary.Fabric(o.bottom);
            var dark = MaterialLibrary.Fabric(new Color(0.08f, 0.07f, 0.06f));
            var cyl = ProcMesh.Cylinder(10);

            hips = Pivot("Hips", transform, new Vector3(0, 0.95f * s, 0));
            torso = Pivot("Torso", hips, Vector3.zero);
            topR = ProcMesh.Make("Chest", torso, cyl, top, new Vector3(0, 0.02f, 0), new Vector3(0.36f, 0.55f, 0.24f) * s).GetComponent<Renderer>();
            ProcMesh.Make("Neck", torso, cyl, skin, new Vector3(0, 0.55f * s, 0), new Vector3(0.1f, 0.08f, 0.1f) * s);
            head = Pivot("Head", torso, new Vector3(0, 0.7f * s, 0));
            ProcMesh.Make("Face", head, ProcMesh.Sphere, skin, Vector3.zero, new Vector3(0.21f, 0.25f, 0.22f) * s);
            ProcMesh.Make("Hair", head, ProcMesh.Sphere, dark, new Vector3(0, 0.04f * s, -0.015f * s), new Vector3(0.22f, 0.2f, 0.22f) * s);
            ProcMesh.Make("Moustache", head, ProcMesh.Box, dark, new Vector3(0, -0.04f * s, 0.105f * s), new Vector3(0.08f, 0.015f, 0.01f) * s);
            ProcMesh.Make("EyeL", head, ProcMesh.LowSphere, dark, new Vector3(-0.045f * s, 0.02f * s, 0.1f * s), Vector3.one * 0.025f * s);
            ProcMesh.Make("EyeR", head, ProcMesh.LowSphere, dark, new Vector3(0.045f * s, 0.02f * s, 0.1f * s), Vector3.one * 0.025f * s);
            if (o.turban)
            {
                headwear = ProcMesh.Make("Turban", head, ProcMesh.Lumpy(3), MaterialLibrary.Fabric(o.head), new Vector3(0, 0.08f * s, 0), new Vector3(0.26f, 0.14f, 0.26f) * s);
                headwearR = headwear.GetComponent<Renderer>();
            }
            else if (o.cap)
            {
                headwear = ProcMesh.Make("Cap", head, cyl, MaterialLibrary.Fabric(new Color(0.9f, 0.9f, 0.88f)), new Vector3(0, 0.09f * s, 0), new Vector3(0.2f, 0.07f, 0.2f) * s);
                headwearR = headwear.GetComponent<Renderer>();
            }

            armL = Limb("ArmL", torso, new Vector3(-0.22f * s, 0.5f * s, 0), top, skin, s, out foreArmL);
            armR = Limb("ArmR", torso, new Vector3(0.22f * s, 0.5f * s, 0), top, skin, s, out foreArmR);

            if (o.saree)
            {
                // A saree pleat skirt covers both legs; legs still swing underneath.
                bottomR = ProcMesh.Make("Saree", hips, ProcMesh.Cone(12), bottom, new Vector3(0, -0.95f * s, 0), new Vector3(0.62f, 1.05f, 0.5f) * s).GetComponent<Renderer>();
                ProcMesh.Make("Pallu", torso, ProcMesh.Box, bottom, new Vector3(-0.05f * s, 0.3f * s, 0.12f * s), new Vector3(0.38f, 0.5f, 0.03f) * s, Quaternion.Euler(0, 0, 35));
            }
            legL = Leg("LegL", hips, new Vector3(-0.1f * s, 0, 0), o.saree ? skin : bottom, skin, s);
            legR = Leg("LegR", hips, new Vector3(0.1f * s, 0, 0), o.saree ? skin : bottom, skin, s);
            if (!o.saree)
            {
                // Dhoti / lungi drape around the thighs.
                bottomR = ProcMesh.Make("Drape", hips, cyl, bottom, new Vector3(0, -0.45f * s, 0), new Vector3(0.38f, 0.5f, 0.27f) * s).GetComponent<Renderer>();
            }
        }

        Transform Pivot(string name, Transform parent, Vector3 pos)
        {
            var t = new GameObject(name).transform;
            t.SetParent(parent, false);
            t.localPosition = pos;
            return t;
        }

        Transform Limb(string name, Transform parent, Vector3 shoulder, Material sleeve, Material skin, float s, out Transform fore)
        {
            var p = Pivot(name, parent, shoulder);
            ProcMesh.Make("Upper", p, ProcMesh.Cylinder(8), sleeve, new Vector3(0, -0.3f * s, 0), new Vector3(0.09f, 0.3f, 0.09f) * s);
            fore = Pivot("Fore", p, new Vector3(0, -0.3f * s, 0));
            ProcMesh.Make("Lower", fore, ProcMesh.Cylinder(8), skin, new Vector3(0, -0.27f * s, 0), new Vector3(0.075f, 0.27f, 0.075f) * s);
            ProcMesh.Make("Hand", fore, ProcMesh.LowSphere, skin, new Vector3(0, -0.29f * s, 0), Vector3.one * 0.09f * s);
            return p;
        }

        Transform Leg(string name, Transform parent, Vector3 hip, Material cloth, Material skin, float s)
        {
            var p = Pivot(name, parent, hip);
            ProcMesh.Make("Thigh", p, ProcMesh.Cylinder(8), cloth, new Vector3(0, -0.45f * s, 0), new Vector3(0.13f, 0.45f, 0.13f) * s);
            ProcMesh.Make("Shin", p, ProcMesh.Cylinder(8), skin, new Vector3(0, -0.88f * s, 0), new Vector3(0.09f, 0.43f, 0.09f) * s);
            ProcMesh.Make("Foot", p, ProcMesh.Box, MaterialLibrary.Fabric(new Color(0.25f, 0.15f, 0.08f)), new Vector3(0, -0.93f * s, 0.05f * s), new Vector3(0.1f, 0.05f, 0.24f) * s);
            return p;
        }

        public void SetOutfit(Outfit o)
        {
            if (topR != null) topR.sharedMaterial = MaterialLibrary.Fabric(o.top);
            if (bottomR != null) bottomR.sharedMaterial = MaterialLibrary.Fabric(o.bottom);
            foreach (var r in armL.GetComponentsInChildren<Renderer>()) if (r.name == "Upper") r.sharedMaterial = MaterialLibrary.Fabric(o.top);
            foreach (var r in armR.GetComponentsInChildren<Renderer>()) if (r.name == "Upper") r.sharedMaterial = MaterialLibrary.Fabric(o.top);
            foreach (var leg in new[] { legL, legR })
                foreach (var r in leg.GetComponentsInChildren<Renderer>()) if (r.name == "Thigh") r.sharedMaterial = MaterialLibrary.Fabric(o.bottom);
            if (headwear != null) headwear.SetActive(o.turban || o.cap);
            if (headwearR != null && o.turban) headwearR.sharedMaterial = MaterialLibrary.Fabric(o.head);
        }

        /// <summary>Movement speed in m/s drives the walk cycle.</summary>
        public void SetSpeed(float metresPerSecond) { speed = metresPerSecond; }
        public void SetWorking(bool w) { working = w; }
        public void SetSitting(bool s) { sitting = s; }

        void Update()
        {
            float dt = Time.deltaTime;
            workBlend = Mathf.MoveTowards(workBlend, working ? 1f : 0f, dt * 4f);
            sitBlend = Mathf.MoveTowards(sitBlend, sitting ? 1f : 0f, dt * 3f);
            phase += dt * Mathf.Lerp(1.5f, 9f, Mathf.Clamp01(speed / 6f)) * (speed > 0.1f ? 1f : 0.3f);
            float stride = Mathf.Clamp01(speed / 4f) * 32f;
            float swing = Mathf.Sin(phase) * stride;
            float breath = Mathf.Sin(Time.time * 1.6f) * 1.5f;

            legL.localRotation = Quaternion.Euler(Mathf.Lerp(swing, -85f, sitBlend), 0, 0);
            legR.localRotation = Quaternion.Euler(Mathf.Lerp(-swing, -85f, sitBlend), 0, 0);
            float work = Mathf.Sin(Time.time * 6f) * 35f;
            armL.localRotation = Quaternion.Euler(Mathf.Lerp(-swing * 0.8f + breath, -70f + work, workBlend), 0, Mathf.Lerp(4f, 0f, workBlend));
            armR.localRotation = Quaternion.Euler(Mathf.Lerp(swing * 0.8f + breath, -80f - work, workBlend), 0, Mathf.Lerp(-4f, 0f, workBlend));
            foreArmL.localRotation = Quaternion.Euler(Mathf.Lerp(-10f - Mathf.Abs(swing) * 0.3f, -30f, workBlend), 0, 0);
            foreArmR.localRotation = Quaternion.Euler(Mathf.Lerp(-10f - Mathf.Abs(swing) * 0.3f, -30f, workBlend), 0, 0);
            torso.localRotation = Quaternion.Euler(Mathf.Lerp(speed * 1.5f, 25f, workBlend) + Mathf.Lerp(0, -5f, sitBlend), Mathf.Sin(phase) * stride * 0.15f, 0);
            float bob = Mathf.Abs(Mathf.Cos(phase)) * Mathf.Clamp01(speed / 4f) * 0.05f;
            hips.localPosition = new Vector3(0, (0.95f + bob - sitBlend * 0.45f - workBlend * 0.08f) * scale, sitBlend * -0.1f);
        }
    }
}
