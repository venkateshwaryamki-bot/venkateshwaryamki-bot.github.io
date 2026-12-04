using System;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Third/first-person farmer: walking, running, sitting, timed work actions
    /// (harvest, watering...), energy and hunger.</summary>
    [RequireComponent(typeof(CharacterController))]
    public class PlayerController : MonoBehaviour
    {
        public const float WalkSpeed = 2.3f, RunSpeed = 5.6f;

        CharacterController cc;
        public CharacterRig Rig { get; private set; }
        FarmSimulation sim;
        float verticalVel;
        float saveTimer;

        // Timed action state
        public bool Busy { get; private set; }
        public string ActionLabel { get; private set; }
        public float ActionProgress { get; private set; }
        float actionDuration, actionElapsed, actionEnergy;
        int actionMinutes;
        Action actionDone;

        public bool InVehicle { get; private set; }
        public Transform Seat { get; private set; }
        public Vector3 Velocity { get; private set; }
        public PlayerState State { get { return sim != null ? sim.State.player : null; } }

        public static PlayerController Create(Transform parent)
        {
            var go = new GameObject("Player");
            go.transform.SetParent(parent, false);
            var cc = go.AddComponent<CharacterController>();
            cc.height = 1.75f; cc.radius = 0.3f; cc.center = new Vector3(0, 0.88f, 0);
            cc.stepOffset = 0.38f; cc.slopeLimit = 50f; cc.skinWidth = 0.03f;
            var pc = go.AddComponent<PlayerController>();
            pc.cc = cc;
            pc.Rig = CharacterRig.Build(go.transform, CharacterRig.PlayerOutfits[0]);
            return pc;
        }

        public void Bind(FarmSimulation s)
        {
            if (sim != null) sim.HourPassed -= OnHour;
            sim = s;
            sim.HourPassed += OnHour;
            var st = s.State.player;
            InVehicle = false;
            Seat = null;
            Busy = false;
            Rig.gameObject.SetActive(true);
            Rig.SetSitting(false);
            Rig.SetWorking(false);
            Rig.SetOutfit(CharacterRig.PlayerOutfits[Mathf.Abs(st.outfit) % CharacterRig.PlayerOutfits.Length]);
            Teleport(new Vector3(st.posX, st.posY + 0.1f, st.posZ), st.rotY);
        }

        void OnHour(int hour)
        {
            var st = sim.State.player;
            bool asleep = Busy && ActionLabel == "Sleeping";
            st.satiety = Mathf.Max(0f, st.satiety - (asleep ? 1.2f : 3f));
            st.energy = Mathf.Clamp(st.energy - (asleep ? -12f : (st.satiety < 15f ? 2.6f : 1.3f)), 0f, 100f);
        }

        public void Teleport(Vector3 pos, float yaw)
        {
            cc.enabled = false;
            transform.position = pos;
            transform.rotation = Quaternion.Euler(0, yaw, 0);
            cc.enabled = true;
            verticalVel = 0f;
        }

        public void SetOutfit(int index)
        {
            sim.State.player.outfit = index;
            Rig.SetOutfit(CharacterRig.PlayerOutfits[index % CharacterRig.PlayerOutfits.Length]);
        }

        /// <summary>Starts an action that plays a work animation for realSeconds, then
        /// advances the clock by gameMinutes and applies the result.</summary>
        public bool BeginAction(string label, float realSeconds, int gameMinutes, float energyCost, Action onDone, Vector3? faceTarget = null)
        {
            if (Busy || InVehicle) return false;
            if (energyCost > 0f && sim.State.player.energy < energyCost * 0.5f)
            {
                GameManager.Instance.UI.Toast("Too tired. Eat a meal or sleep at the farmhouse.", 2);
                return false;
            }
            StandUp();
            Busy = true;
            ActionLabel = label;
            actionDuration = Mathf.Max(0.1f, realSeconds);
            actionElapsed = 0f;
            actionMinutes = gameMinutes;
            actionEnergy = energyCost;
            actionDone = onDone;
            ActionProgress = 0f;
            Rig.SetWorking(label != "Sleeping" && label != "Eating");
            if (faceTarget.HasValue)
            {
                Vector3 d = faceTarget.Value - transform.position; d.y = 0;
                if (d.sqrMagnitude > 0.01f) transform.rotation = Quaternion.LookRotation(d);
            }
            return true;
        }

        public void CancelAction() { Busy = false; Rig.SetWorking(false); actionDone = null; }

        public void Sit(Transform seat)
        {
            if (Busy || InVehicle) return;
            Seat = seat;
            cc.enabled = false;
            transform.position = seat.position;
            transform.rotation = seat.rotation;
            Rig.SetSitting(true);
        }

        public void StandUp()
        {
            if (Seat == null) return;
            Vector3 p = Seat.position + Seat.forward * 0.7f;
            Seat = null;
            Rig.SetSitting(false);
            Teleport(p, transform.eulerAngles.y);
        }

        public void EnterVehicle()
        {
            StandUp();
            InVehicle = true;
            cc.enabled = false;
            Rig.gameObject.SetActive(false);
            sim.State.player.inVehicle = true;
        }

        public void ExitVehicle(Vector3 pos, float yaw)
        {
            InVehicle = false;
            Rig.gameObject.SetActive(true);
            sim.State.player.inVehicle = false;
            Teleport(pos, yaw);
        }

        void Update()
        {
            var gm = GameManager.Instance;
            if (sim == null || gm == null) return;
            if (InVehicle) { transform.position = gm.Tractor.SeatPosition; return; }

            if (Busy)
            {
                actionElapsed += Time.deltaTime;
                ActionProgress = Mathf.Clamp01(actionElapsed / actionDuration);
                Rig.SetSpeed(0f);
                if (actionElapsed >= actionDuration)
                {
                    Busy = false;
                    Rig.SetWorking(false);
                    var st = sim.State.player;
                    st.energy = Mathf.Max(0f, st.energy - actionEnergy);
                    if (actionMinutes > 0) gm.AdvanceGameMinutes(actionMinutes);
                    var done = actionDone; actionDone = null;
                    if (done != null) done();
                }
                return;
            }

            if (gm.Mode != GameMode.Playing || gm.UI.IsModalOpen)
            {
                Rig.SetSpeed(0f);
                return;
            }

            Vector2 mv = gm.Input.Move;
            if (Seat != null)
            {
                if (mv.sqrMagnitude > 0.1f) StandUp(); else return;
            }

            // Camera-relative movement.
            Transform camT = gm.Cam.transform;
            Vector3 fwd = camT.forward; fwd.y = 0; fwd.Normalize();
            Vector3 right = camT.right; right.y = 0; right.Normalize();
            Vector3 dir = fwd * mv.y + right * mv.x;
            float mag = Mathf.Clamp01(dir.magnitude);
            bool tired = sim.State.player.energy < 15f;
            float speed = (gm.Input.Sprint && !tired ? RunSpeed : WalkSpeed) * mag;
            if (gm.Cam.Mode == CameraMode.FirstPerson)
            {
                transform.rotation = Quaternion.Euler(0, camT.eulerAngles.y, 0);
            }
            else if (mag > 0.05f)
            {
                Quaternion target = Quaternion.LookRotation(dir);
                transform.rotation = Quaternion.Slerp(transform.rotation, target, Time.deltaTime * 10f);
            }
            if (cc.isGrounded && verticalVel < 0f) verticalVel = -1f;
            verticalVel += Physics.gravity.y * Time.deltaTime;
            Vector3 motion = (mag > 0.05f ? dir.normalized * speed : Vector3.zero);
            Velocity = motion;
            cc.Move((motion + Vector3.up * verticalVel) * Time.deltaTime);
            Rig.SetSpeed(speed);
            if (speed > 0.5f) gm.Audio.Footstep(speed);

            if (transform.position.y < -30f) Teleport(new Vector3(6f, 1f, -16f), 180f);

            saveTimer += Time.deltaTime;
            if (saveTimer > 0.5f)
            {
                saveTimer = 0f;
                var ps = sim.State.player;
                ps.posX = transform.position.x; ps.posY = transform.position.y; ps.posZ = transform.position.z;
                ps.rotY = transform.eulerAngles.y;
            }
        }
    }
}
