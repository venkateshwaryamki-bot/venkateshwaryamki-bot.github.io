using UnityEngine;

namespace Grameen
{
    public enum CameraMode { ThirdPerson, FirstPerson, Aerial, Vehicle, Cinematic }

    /// <summary>Third-person orbit, first-person, vehicle-follow and aerial farm
    /// inspection cameras. In aerial mode, tapping a tree opens its inspection card.</summary>
    public class CameraController : MonoBehaviour
    {
        public CameraMode Mode { get; private set; }
        public Camera Cam { get; private set; }
        PlayerController player;
        VehicleController vehicle;
        float yaw = 180f, pitch = 16f, distance = 5.5f;
        float aerialHeight = 110f;
        Vector3 aerialFocus;
        Vector3 smoothPos;
        CameraMode lastGroundMode = CameraMode.ThirdPerson;
        float cinematicT;

        public static CameraController Create()
        {
            Camera cam = Camera.main;
            if (cam == null)
            {
                var go = new GameObject("Main Camera") { tag = "MainCamera" };
                cam = go.AddComponent<Camera>();
                go.AddComponent<AudioListener>();
            }
            cam.nearClipPlane = 0.15f;
            cam.farClipPlane = 900f;
            cam.fieldOfView = 58f;
            var cc = cam.gameObject.GetComponent<CameraController>();
            if (cc == null) cc = cam.gameObject.AddComponent<CameraController>();
            cc.Cam = cam;
            GameSettings.Apply();
            return cc;
        }

        public void Bind(PlayerController p, VehicleController v, bool cinematic)
        {
            player = p; vehicle = v;
            Mode = cinematic ? CameraMode.Cinematic : CameraMode.ThirdPerson;
            yaw = p.transform.eulerAngles.y;
            smoothPos = transform.position;
            if (p.InVehicle) Mode = CameraMode.Vehicle;
        }

        public void CycleMode()
        {
            if (Mode == CameraMode.Vehicle) return;
            switch (Mode)
            {
                case CameraMode.ThirdPerson: SetMode(CameraMode.FirstPerson); break;
                case CameraMode.FirstPerson: SetMode(CameraMode.Aerial); break;
                default: SetMode(CameraMode.ThirdPerson); break;
            }
        }

        public void SetMode(CameraMode m)
        {
            if (m == CameraMode.Aerial) { aerialFocus = player.transform.position; aerialHeight = 110f; }
            if (m == CameraMode.ThirdPerson || m == CameraMode.FirstPerson) lastGroundMode = m;
            Mode = m;
        }

        public void EnterVehicleMode() { Mode = CameraMode.Vehicle; }
        public void ExitVehicleMode() { Mode = lastGroundMode; yaw = player.transform.eulerAngles.y; }
        public void SetCinematic(bool on) { Mode = on ? CameraMode.Cinematic : CameraMode.ThirdPerson; }

        void LateUpdate()
        {
            var gm = GameManager.Instance;
            if (gm == null || player == null) return;
            var input = gm.Input;
            bool uiBlocked = gm.UI != null && gm.UI.IsModalOpen;
            Vector2 look = uiBlocked ? Vector2.zero : input.Look;
            float zoom = uiBlocked ? 0f : input.Zoom;

            switch (Mode)
            {
                case CameraMode.Cinematic:
                    {
                        // Slow orbit over the farm for the main menu.
                        cinematicT += Time.deltaTime * 0.035f;
                        Vector3 c = new Vector3(70f, 0f, 40f);
                        Vector3 pos = c + new Vector3(Mathf.Cos(cinematicT) * 150f, 45f + Mathf.Sin(cinematicT * 0.7f) * 12f, Mathf.Sin(cinematicT) * 150f);
                        transform.position = pos;
                        transform.rotation = Quaternion.LookRotation(c + Vector3.up * 5f - pos);
                        Cam.fieldOfView = 50f;
                        break;
                    }
                case CameraMode.ThirdPerson:
                    {
                        yaw += look.x; pitch = Mathf.Clamp(pitch - look.y, -25f, 70f);
                        distance = Mathf.Clamp(distance - zoom, 2.2f, 12f);
                        // Gently swing behind the player while walking forward without manual look.
                        if (look.sqrMagnitude < 0.01f && player.Velocity.sqrMagnitude > 1f)
                            yaw = Mathf.LerpAngle(yaw, player.transform.eulerAngles.y, Time.deltaTime * 0.6f);
                        Vector3 target = player.transform.position + Vector3.up * 1.55f;
                        Quaternion rot = Quaternion.Euler(pitch, yaw, 0);
                        Vector3 desired = target - rot * Vector3.forward * distance;
                        RaycastHit hit;
                        if (Physics.SphereCast(target, 0.25f, desired - target, out hit, distance, ~0, QueryTriggerInteraction.Ignore) && hit.collider.gameObject != player.gameObject)
                            desired = target + (desired - target).normalized * Mathf.Max(0.6f, hit.distance - 0.1f);
                        transform.position = desired;
                        transform.rotation = rot;
                        Cam.fieldOfView = Mathf.Lerp(Cam.fieldOfView, 58f, Time.deltaTime * 4f);
                        break;
                    }
                case CameraMode.FirstPerson:
                    {
                        yaw += look.x; pitch = Mathf.Clamp(pitch - look.y, -70f, 75f);
                        transform.position = player.transform.position + Vector3.up * (player.Seat != null ? 1.2f : 1.62f) + player.transform.forward * 0.12f;
                        transform.rotation = Quaternion.Euler(pitch, yaw, 0);
                        Cam.fieldOfView = Mathf.Lerp(Cam.fieldOfView, 68f, Time.deltaTime * 4f);
                        break;
                    }
                case CameraMode.Vehicle:
                    {
                        yaw += look.x;
                        if (look.sqrMagnitude < 0.01f) yaw = Mathf.LerpAngle(yaw, vehicle.transform.eulerAngles.y, Time.deltaTime * 1.5f);
                        distance = Mathf.Clamp(distance - zoom, 5f, 16f);
                        Vector3 target = vehicle.transform.position + Vector3.up * 2.2f;
                        Quaternion rot = Quaternion.Euler(18f, yaw, 0);
                        Vector3 desired = target - rot * Vector3.forward * Mathf.Max(distance, 7.5f);
                        smoothPos = Vector3.Lerp(smoothPos, desired, Time.deltaTime * 6f);
                        transform.position = smoothPos;
                        transform.rotation = Quaternion.LookRotation(target - smoothPos);
                        Cam.fieldOfView = Mathf.Lerp(Cam.fieldOfView, 60f + vehicle.SpeedKmh * 0.25f, Time.deltaTime * 2f);
                        break;
                    }
                case CameraMode.Aerial:
                    {
                        aerialHeight = Mathf.Clamp(aerialHeight - zoom * 12f, 25f, 320f);
                        Vector2 pan = uiBlocked ? Vector2.zero : input.PanDelta;
                        float k = aerialHeight / Screen.height * 1.6f;
                        aerialFocus -= new Vector3(pan.x * k, 0, pan.y * k);
                        aerialFocus.x = Mathf.Clamp(aerialFocus.x, -420f, 520f);
                        aerialFocus.z = Mathf.Clamp(aerialFocus.z, -320f, 340f);
                        Vector3 pos = aerialFocus + new Vector3(0, aerialHeight, -aerialHeight * 0.35f);
                        transform.position = Vector3.Lerp(transform.position, pos, Time.deltaTime * 8f);
                        transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(aerialFocus - pos), Time.deltaTime * 8f);
                        Cam.fieldOfView = 55f;
                        if (input.Tap.HasValue && !uiBlocked) gm.Trees.TrySelectAtScreen(input.Tap.Value);
                        break;
                    }
            }
        }

        public Vector3 AerialFocus { get { return aerialFocus; } }

        /// <summary>Switches to the aerial camera centred on a world position (used by "Show on map").</summary>
        public void FocusAerial(Vector3 p, float height = 45f)
        {
            if (Mode == CameraMode.Vehicle) return;
            Mode = CameraMode.Aerial;
            aerialFocus = p;
            aerialHeight = height;
        }
    }
}
