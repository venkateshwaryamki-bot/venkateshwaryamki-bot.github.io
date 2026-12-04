using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Procedural 45 HP tractor model with steerable front wheels.</summary>
    public class TractorModel
    {
        public Transform root, wheelFL, wheelFR, wheelRL, wheelRR, steerL, steerR, seat, rotavator, trailer, hitchPoint;
        public Light lightL, lightR;

        public static TractorModel Build(Transform parent, Color body)
        {
            var m = new TractorModel();
            m.root = new GameObject("TractorModel").transform;
            m.root.SetParent(parent, false);
            var paint = MaterialLibrary.Metal(body);
            var black = MaterialLibrary.Flat(new Color(0.06f, 0.06f, 0.06f));
            var grey = MaterialLibrary.Metal(new Color(0.55f, 0.55f, 0.57f));
            var rim = MaterialLibrary.Metal(new Color(0.9f, 0.75f, 0.15f));
            var t = m.root;
            ProcMesh.Make("Chassis", t, ProcMesh.Box, grey, new Vector3(0, 0.85f, 0.2f), new Vector3(0.7f, 0.5f, 2.6f));
            ProcMesh.Make("Bonnet", t, ProcMesh.Box, paint, new Vector3(0, 1.25f, 0.9f), new Vector3(0.85f, 0.65f, 1.6f));
            ProcMesh.Make("Grille", t, ProcMesh.Box, black, new Vector3(0, 1.2f, 1.71f), new Vector3(0.75f, 0.5f, 0.04f));
            ProcMesh.Make("Fender", t, ProcMesh.Box, paint, new Vector3(0, 1.45f, -0.75f), new Vector3(1.9f, 0.08f, 1.2f));
            ProcMesh.Make("Seat", t, ProcMesh.Box, black, new Vector3(0, 1.6f, -0.8f), new Vector3(0.5f, 0.12f, 0.45f));
            ProcMesh.Make("SeatBack", t, ProcMesh.Box, black, new Vector3(0, 1.85f, -1.05f), new Vector3(0.5f, 0.45f, 0.08f));
            ProcMesh.Make("Steering", t, ProcMesh.Cylinder(12), black, new Vector3(0, 1.95f, -0.25f), new Vector3(0.42f, 0.03f, 0.42f), Quaternion.Euler(-35, 0, 0));
            ProcMesh.Make("Exhaust", t, ProcMesh.Cylinder(8), black, new Vector3(0.3f, 1.5f, 1.3f), new Vector3(0.09f, 1.1f, 0.09f));
            // Canopy (sun roof on four posts) - common on Indian tractors
            foreach (var o in new[] { new Vector2(-0.85f, -1.3f), new Vector2(0.85f, -1.3f), new Vector2(-0.85f, -0.2f), new Vector2(0.85f, -0.2f) })
                ProcMesh.Make("Post", t, ProcMesh.Box, black, new Vector3(o.x, 2.1f, o.y), new Vector3(0.05f, 1.3f, 0.05f));
            ProcMesh.Make("Canopy", t, ProcMesh.Box, paint, new Vector3(0, 2.78f, -0.75f), new Vector3(1.9f, 0.06f, 1.4f));
            m.wheelRL = Wheel(t, black, rim, new Vector3(-0.85f, 0.78f, -0.75f), 1.56f, 0.45f);
            m.wheelRR = Wheel(t, black, rim, new Vector3(0.85f, 0.78f, -0.75f), 1.56f, 0.45f);
            m.steerL = new GameObject("SteerL").transform; m.steerL.SetParent(t, false); m.steerL.localPosition = new Vector3(-0.7f, 0.45f, 1.35f);
            m.steerR = new GameObject("SteerR").transform; m.steerR.SetParent(t, false); m.steerR.localPosition = new Vector3(0.7f, 0.45f, 1.35f);
            m.wheelFL = Wheel(m.steerL, black, rim, Vector3.zero, 0.9f, 0.22f);
            m.wheelFR = Wheel(m.steerR, black, rim, Vector3.zero, 0.9f, 0.22f);
            m.seat = new GameObject("SeatPoint").transform; m.seat.SetParent(t, false); m.seat.localPosition = new Vector3(0, 0.75f, -0.8f);
            m.hitchPoint = new GameObject("Hitch").transform; m.hitchPoint.SetParent(t, false); m.hitchPoint.localPosition = new Vector3(0, 0.6f, -1.5f);

            // Implements (hidden until hitched)
            m.rotavator = new GameObject("Rotavator").transform; m.rotavator.SetParent(t, false); m.rotavator.localPosition = new Vector3(0, 0, -2.2f);
            ProcMesh.Make("Body", m.rotavator, ProcMesh.Box, MaterialLibrary.Metal(new Color(0.9f, 0.45f, 0.05f)), new Vector3(0, 0.55f, 0), new Vector3(1.9f, 0.5f, 0.7f));
            ProcMesh.Make("Blades", m.rotavator, ProcMesh.Cylinder(10), grey, new Vector3(-0.95f, 0.3f, 0), new Vector3(0.45f, 1.9f, 0.45f), Quaternion.Euler(0, 0, -90));
            m.trailer = new GameObject("Trailer").transform; m.trailer.SetParent(t, false); m.trailer.localPosition = new Vector3(0, 0, -4f);
            ProcMesh.Make("Bed", m.trailer, ProcMesh.Box, MaterialLibrary.Metal(new Color(0.2f, 0.4f, 0.2f)), new Vector3(0, 1.1f, 0), new Vector3(2f, 0.9f, 3.2f));
            ProcMesh.Make("Bar", m.trailer, ProcMesh.Box, grey, new Vector3(0, 0.6f, 1.9f), new Vector3(0.12f, 0.12f, 1.2f));
            Wheel(m.trailer, black, rim, new Vector3(-1.05f, 0.45f, 0), 0.9f, 0.25f);
            Wheel(m.trailer, black, rim, new Vector3(1.05f, 0.45f, 0), 0.9f, 0.25f);
            m.lightL = HeadLight(t, new Vector3(-0.3f, 1.25f, 1.75f));
            m.lightR = HeadLight(t, new Vector3(0.3f, 1.25f, 1.75f));
            return m;
        }

        static Transform Wheel(Transform parent, Material tyre, Material rim, Vector3 pos, float dia, float width)
        {
            var w = new GameObject("Wheel").transform;
            w.SetParent(parent, false);
            w.localPosition = pos;
            ProcMesh.Make("Tyre", w, ProcMesh.Cylinder(16), tyre, new Vector3(-width * 0.5f, 0, 0), new Vector3(dia, width, dia), Quaternion.Euler(0, 0, -90));
            ProcMesh.Make("Rim", w, ProcMesh.Cylinder(12), rim, new Vector3(-width * 0.52f, 0, 0), new Vector3(dia * 0.55f, width * 1.04f, dia * 0.55f), Quaternion.Euler(0, 0, -90));
            return w;
        }

        static Light HeadLight(Transform t, Vector3 p)
        {
            ProcMesh.Make("Lamp", t, ProcMesh.LowSphere, MaterialLibrary.Flat(new Color(1f, 0.95f, 0.8f)), p, Vector3.one * 0.18f);
            var l = new GameObject("Light").AddComponent<Light>();
            l.transform.SetParent(t, false);
            l.transform.localPosition = p + Vector3.forward * 0.1f;
            l.transform.localRotation = Quaternion.Euler(10, 0, 0);
            l.type = LightType.Spot; l.range = 30f; l.spotAngle = 70f; l.intensity = 0f; l.shadows = LightShadows.None;
            return l;
        }

        /// <summary>Non-drivable showroom model.</summary>
        public static void Static(Transform parent, Vector3 pos, float yRot, Color body)
        {
            var go = new GameObject("DisplayTractor").transform;
            go.SetParent(parent, false);
            go.localPosition = pos; go.localRotation = Quaternion.Euler(0, yRot, 0);
            var m = Build(go, body);
            m.rotavator.gameObject.SetActive(false); m.trailer.gameObject.SetActive(false);
            m.lightL.enabled = false; m.lightR.enabled = false;
            var c = go.gameObject.AddComponent<BoxCollider>(); c.center = new Vector3(0, 1f, 0.2f); c.size = new Vector3(1.9f, 1.8f, 3.6f);
        }
    }

    /// <summary>Drivable tractor: throttle/steer from the joystick, fuel, wear,
    /// collision damage, hitched implements and rotavator tillage of leased plots.</summary>
    [RequireComponent(typeof(Rigidbody))]
    public class VehicleController : MonoBehaviour
    {
        public const float MaxSpeed = 8.3f, MaxReverse = 3f, TillSpeed = 2.8f;
        Rigidbody rb;
        TractorModel model;
        FarmSimulation sim;
        float speed, steer, wheelSpin, saveTimer;
        public bool Driving { get; private set; }
        public bool RotavatorDown { get; private set; }
        public float SpeedKmh { get { return Mathf.Abs(speed) * 3.6f; } }
        public float Throttle { get; private set; }
        public VehicleState State { get { return sim.State.tractor; } }
        public Vector3 SeatPosition { get { return model.seat.position; } }
        public string Hitched { get { return sim != null ? sim.State.tractor.hitched : ""; } }

        public static VehicleController CreateTractor(Transform parent)
        {
            var go = new GameObject("Tractor");
            go.transform.SetParent(parent, false);
            var rb = go.AddComponent<Rigidbody>();
            rb.mass = 2400f;
            rb.interpolation = RigidbodyInterpolation.Interpolate;
            rb.constraints = RigidbodyConstraints.FreezeRotationX | RigidbodyConstraints.FreezeRotationZ;
            rb.centerOfMass = new Vector3(0, 0.5f, 0);
            var col = go.AddComponent<BoxCollider>();
            col.center = new Vector3(0, 1.05f, 0.15f);
            col.size = new Vector3(1.9f, 1.5f, 3.5f);
            col.material = new PhysicMaterial("TractorSlide") { dynamicFriction = 0f, staticFriction = 0f, frictionCombine = PhysicMaterialCombine.Minimum };
            var vc = go.AddComponent<VehicleController>();
            vc.rb = rb;
            vc.model = TractorModel.Build(go.transform, new Color(0.72f, 0.1f, 0.08f));
            go.AddComponent<Interactable>().Setup("Tractor", vc.Actions, vc.Describe, 3.4f).focusOffset = new Vector3(0, 1f, 0);
            return vc;
        }

        public void Bind(FarmSimulation s)
        {
            sim = s;
            Driving = false;
            RotavatorDown = false;
            var st = s.State.tractor;
            rb.velocity = Vector3.zero;
            speed = 0f;
            transform.position = new Vector3(st.posX, st.posY, st.posZ);
            transform.rotation = Quaternion.Euler(0, st.rotY, 0);
            rb.position = transform.position; rb.rotation = transform.rotation;
            RefreshImplements();
        }

        string Describe()
        {
            var st = State;
            return "Fuel " + st.fuel.ToString("0") + "/" + st.fuelCapacity.ToString("0") + " L · Condition " + st.condition.ToString("0") + "% · " + (string.IsNullOrEmpty(st.hitched) ? "no implement" : st.hitched);
        }

        void Actions(List<InteractionAction> a)
        {
            var gm = GameManager.Instance;
            a.Add(new InteractionAction("Drive", Enter));
            float diesel = sim.Inventory.Count("diesel");
            bool nearDrum = gm.World.dieselDrum != null && Vector3.Distance(transform.position, gm.World.dieselDrum.position) < 10f;
            if (nearDrum && State.fuel < State.fuelCapacity - 1f)
                a.Add(new InteractionAction("Refuel from drum (" + diesel.ToString("0") + " L)", RefuelFromStore, diesel > 0.5f));
            if (Vector3.Distance(transform.position, gm.World.implementRack.position) < 14f)
            {
                foreach (var imp in new[] { "rotavator", "trailer" })
                {
                    if (!sim.State.ownedMachines.Contains(imp) || State.hitched == imp) continue;
                    string id = imp;
                    a.Add(new InteractionAction("Hitch " + sim.Config.Machine(id).name, () => Hitch(id)));
                }
                if (!string.IsNullOrEmpty(State.hitched)) a.Add(new InteractionAction("Unhitch " + State.hitched, () => Hitch("")));
            }
        }

        public void Hitch(string implement)
        {
            State.hitched = implement;
            RotavatorDown = false;
            RefreshImplements();
            GameManager.Instance.UI.Toast(string.IsNullOrEmpty(implement) ? "Implement parked at the shed." : "Hitched the " + implement + ".", 1);
        }

        void RefreshImplements()
        {
            model.rotavator.gameObject.SetActive(State.hitched == "rotavator");
            model.trailer.gameObject.SetActive(State.hitched == "trailer");
        }

        void RefuelFromStore()
        {
            float need = State.fuelCapacity - State.fuel;
            float have = sim.Inventory.Count("diesel");
            float amt = Mathf.Min(need, have);
            if (amt <= 0f) return;
            GameManager.Instance.Player.BeginAction("Refuelling", 2f, 10, 1f, () =>
            {
                sim.Inventory.Remove("diesel", amt);
                State.fuel += amt;
                GameManager.Instance.UI.Toast("Added " + amt.ToString("0") + " L diesel.", 1);
            }, transform.position);
        }

        /// <summary>Fill up directly at the village fuel station (paid).</summary>
        public void BuyFuel()
        {
            float need = State.fuelCapacity - State.fuel;
            var def = sim.Config.Item("diesel");
            if (need < 0.5f) return;
            if (!sim.Economy.TrySpend(need * def.buyPrice, Categories.Fuel, Enterprise.General, need.ToString("0") + " L diesel (fuel station)")) return;
            State.fuel = State.fuelCapacity;
            GameManager.Instance.UI.Toast("Tank full: " + need.ToString("0") + " L for " + SimMath.Rupees(need * def.buyPrice), 1);
        }

        /// <summary>Workshop service: restores condition.</summary>
        public void Service()
        {
            float missing = 100f - State.condition;
            if (missing < 1f) { GameManager.Instance.UI.Toast("The tractor is already in top condition.", 0); return; }
            double cost = 1500 + missing * 180;
            if (!sim.Economy.TrySpend(cost, Categories.Maintenance, Enterprise.General, "Tractor service & repairs")) return;
            State.condition = 100f;
            GameManager.Instance.AdvanceGameMinutes(120);
            GameManager.Instance.UI.Toast("Tractor serviced for " + SimMath.Rupees(cost) + ".", 1);
        }

        public void Enter()
        {
            var gm = GameManager.Instance;
            gm.Player.EnterVehicle();
            gm.Cam.EnterVehicleMode();
            Driving = true;
        }

        public void Exit()
        {
            var gm = GameManager.Instance;
            Driving = false;
            Throttle = 0f;
            RotavatorDown = false;
            Vector3 p = transform.position - transform.right * 1.8f;
            p.y = WorldBuilder.Height(p.x, p.z) + 0.2f;
            gm.Player.ExitVehicle(p, transform.eulerAngles.y);
            gm.Cam.ExitVehicleMode();
        }

        public void ToggleRotavator()
        {
            if (State.hitched != "rotavator") return;
            RotavatorDown = !RotavatorDown;
        }

        void Update()
        {
            if (sim == null) return;
            var gm = GameManager.Instance;
            if (Driving && gm.Mode == GameMode.Playing)
            {
                if (gm.Input.Pressed("vehicle") || gm.Input.Pressed("back")) { Exit(); return; }
                if (gm.Input.Pressed("implement")) ToggleRotavator();
            }
            // Visual: wheel spin & steering, rotavator height, headlights.
            wheelSpin += speed * Time.deltaTime * 70f;
            foreach (var w in new[] { model.wheelRL, model.wheelRR }) w.localRotation = Quaternion.Euler(wheelSpin * 0.6f, 0, 0);
            foreach (var w in new[] { model.wheelFL, model.wheelFR }) w.localRotation = Quaternion.Euler(wheelSpin, 0, 0);
            model.steerL.localRotation = model.steerR.localRotation = Quaternion.Euler(0, steer * 30f, 0);
            model.rotavator.localPosition = new Vector3(0, RotavatorDown ? -0.25f : 0.1f, -2.2f);
            bool night = gm.Weather != null && gm.Weather.IsDark;
            float li = Driving && night ? 2.2f : 0f;
            model.lightL.intensity = model.lightR.intensity = li;
            gm.Audio.SetEngine(Driving && State.fuel > 0f, Mathf.Abs(Throttle), transform.position);
        }

        void FixedUpdate()
        {
            if (sim == null) return;
            var gm = GameManager.Instance;
            var st = State;
            float dt = Time.fixedDeltaTime;
            Vector2 mv = Driving && gm.Mode == GameMode.Playing && !gm.UI.IsModalOpen ? gm.Input.Move : Vector2.zero;
            bool engine = Driving && st.fuel > 0f;
            Throttle = engine ? mv.y : 0f;
            steer = Mathf.MoveTowards(steer, mv.x, dt * 2.5f);
            float top = RotavatorDown ? TillSpeed : MaxSpeed * (st.condition < 25f ? 0.6f : 1f) * (st.hitched == "trailer" ? 0.85f : 1f);
            float target = Throttle >= 0f ? Throttle * top : Throttle * MaxReverse;
            bool brake = gm.Input.Pressed("brake") || (Throttle != 0f && Mathf.Sign(Throttle) != Mathf.Sign(speed) && Mathf.Abs(speed) > 0.3f);
            float accel = brake ? 7f : (Mathf.Abs(target) > Mathf.Abs(speed) ? 2.4f : 1.6f);
            speed = Mathf.MoveTowards(speed, target, accel * dt);

            float yawRate = steer * 38f * Mathf.Clamp01(Mathf.Abs(speed) / 2.5f) * Mathf.Sign(speed);
            rb.MoveRotation(rb.rotation * Quaternion.Euler(0, yawRate * dt, 0));
            Vector3 v = transform.forward * speed;
            v.y = rb.velocity.y;
            rb.velocity = v;

            // Fuel and wear are counted in game time.
            float gameMinutes = gm.Clock.GameMinutesPerSecond * dt;
            if (engine)
            {
                st.fuel = Mathf.Max(0f, st.fuel - gameMinutes * (0.03f + 0.06f * Mathf.Abs(Throttle) + (RotavatorDown ? 0.05f : 0f)));
                st.engineHours += gameMinutes / 60f;
                st.condition = Mathf.Max(0f, st.condition - gameMinutes * 0.0008f);
                if (st.fuel <= 0f) gm.UI.Toast("The tractor ran out of diesel! Buy diesel at the fuel station or fertilizer shop.", 3);
            }

            if (RotavatorDown && Mathf.Abs(speed) > 0.3f)
            {
                Vector3 back = model.rotavator.position;
                for (int i = -1; i <= 1; i++) gm.Crops.TillAt(back + transform.right * i * 0.9f);
            }

            saveTimer += dt;
            if (saveTimer > 0.5f)
            {
                saveTimer = 0f;
                st.posX = transform.position.x; st.posY = transform.position.y; st.posZ = transform.position.z; st.rotY = transform.eulerAngles.y;
            }
            if (transform.position.y < -20f) { transform.position = gm.World.tractorHome + Vector3.up; rb.velocity = Vector3.zero; speed = 0f; }
        }

        void OnCollisionEnter(Collision c)
        {
            if (sim == null) return;
            float impact = c.relativeVelocity.magnitude;
            if (impact > 3.5f && Mathf.Abs(speed) > 2f)
            {
                float dmg = (impact - 3f) * 2.5f;
                State.condition = Mathf.Max(0f, State.condition - dmg);
                speed *= 0.2f;
                GameManager.Instance.UI.Toast("Crash! Tractor condition -" + dmg.ToString("0") + "%.", 3);
                GameManager.Instance.Audio.Thud();
            }
        }
    }
}
