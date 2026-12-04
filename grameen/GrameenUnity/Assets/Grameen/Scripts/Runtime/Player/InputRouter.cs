using System.Collections.Generic;
using UnityEngine;

namespace Grameen
{
    /// <summary>Unifies touch (virtual joystick, look-drag, pinch, tap) and keyboard/mouse
    /// into one set of values that gameplay reads. The on-screen buttons call Press().
    /// Uses the legacy Input Manager: set Player Settings &gt; Active Input Handling to
    /// "Both" or "Input Manager (Old)".</summary>
    [DefaultExecutionOrder(-100)]
    public class InputRouter : MonoBehaviour
    {
        public Vector2 Move;          // -1..1, joystick or WASD
        public Vector2 Look;          // pixels*sensitivity this frame
        public float Zoom;            // + zoom in
        public bool Sprint;
        public Vector2? Tap;          // screen position (bottom-left origin) of a quick tap on the world
        public Vector2 PanDelta;      // aerial camera drag

        // Joystick visual state for the UI (GUI coordinates, top-left origin).
        public bool JoystickActive;
        public Vector2 JoystickOrigin, JoystickKnob;
        public float JoystickRadius = 70f;

        readonly HashSet<string> pressed = new HashSet<string>();
        readonly HashSet<string> pending = new HashSet<string>();
        readonly List<Rect> blockers = new List<Rect>();
        readonly List<Rect> nextBlockers = new List<Rect>();

        int joyFinger = -1, lookFinger = -1, pinchFinger = -1;
        Vector2 lookLast, pinchLast;
        float lookStartTime; Vector2 lookStartPos; bool lookMoved;
        Vector2 mouseLast; float mouseDownTime; Vector2 mouseDownPos; bool mouseDragged;

        /// <summary>UI buttons call this; the action is visible to gameplay next Update.</summary>
        public void Press(string action) { pending.Add(action); }
        public bool Pressed(string action) { return pressed.Contains(action); }

        /// <summary>Screen-space rect (GUI coordinates) that should swallow touches.</summary>
        public void Block(Rect guiRect) { nextBlockers.Add(guiRect); }

        public bool IsOverUI(Vector2 screenPos)
        {
            Vector2 gui = new Vector2(screenPos.x, Screen.height - screenPos.y);
            foreach (var r in blockers) if (r.Contains(gui)) return true;
            return false;
        }

        void Update()
        {
            pressed.Clear();
            foreach (var p in pending) pressed.Add(p);
            pending.Clear();
            blockers.Clear();
            blockers.AddRange(nextBlockers);
            nextBlockers.Clear();

            Move = Vector2.zero; Look = Vector2.zero; Zoom = 0f; Tap = null; PanDelta = Vector2.zero;
            JoystickRadius = 70f * UIManager.Scale;
            float sens = GameSettings.LookSensitivity;

            if (UnityEngine.Input.touchCount > 0) HandleTouches(sens);
            else
            {
                JoystickActive = false;
                joyFinger = lookFinger = pinchFinger = -1;
                HandleMouse(sens);
            }
            HandleKeyboard();
        }

        void HandleTouches(float sens)
        {
            for (int i = 0; i < UnityEngine.Input.touchCount; i++)
            {
                Touch t = UnityEngine.Input.GetTouch(i);
                switch (t.phase)
                {
                    case TouchPhase.Began:
                        if (IsOverUI(t.position)) break;
                        if (t.position.x < Screen.width * 0.42f && joyFinger < 0)
                        {
                            joyFinger = t.fingerId;
                            JoystickOrigin = new Vector2(t.position.x, Screen.height - t.position.y);
                            JoystickKnob = JoystickOrigin;
                            JoystickActive = true;
                        }
                        else if (lookFinger < 0)
                        {
                            lookFinger = t.fingerId; lookLast = t.position;
                            lookStartTime = Time.unscaledTime; lookStartPos = t.position; lookMoved = false;
                        }
                        else if (pinchFinger < 0) { pinchFinger = t.fingerId; pinchLast = t.position; }
                        break;
                    case TouchPhase.Moved:
                    case TouchPhase.Stationary:
                        if (t.fingerId == joyFinger)
                        {
                            Vector2 gui = new Vector2(t.position.x, Screen.height - t.position.y);
                            Vector2 d = Vector2.ClampMagnitude(gui - JoystickOrigin, JoystickRadius);
                            JoystickKnob = JoystickOrigin + d;
                            Move = new Vector2(d.x, -d.y) / JoystickRadius;
                        }
                        else if (t.fingerId == lookFinger)
                        {
                            Vector2 delta = t.position - lookLast;
                            lookLast = t.position;
                            if ((t.position - lookStartPos).sqrMagnitude > 400f) lookMoved = true;
                            if (pinchFinger >= 0) break;
                            Look += delta * 0.25f * sens;
                            PanDelta += delta;
                        }
                        else if (t.fingerId == pinchFinger) pinchLast = t.position;
                        break;
                    case TouchPhase.Ended:
                    case TouchPhase.Canceled:
                        if (t.fingerId == joyFinger) { joyFinger = -1; JoystickActive = false; }
                        else if (t.fingerId == lookFinger)
                        {
                            if (!lookMoved && Time.unscaledTime - lookStartTime < 0.3f) Tap = t.position;
                            lookFinger = -1;
                        }
                        else if (t.fingerId == pinchFinger) pinchFinger = -1;
                        break;
                }
            }
            // Pinch zoom with the look finger + a second finger.
            if (lookFinger >= 0 && pinchFinger >= 0)
            {
                Vector2 a = Vector2.zero, b = Vector2.zero, da = Vector2.zero, db = Vector2.zero;
                for (int i = 0; i < UnityEngine.Input.touchCount; i++)
                {
                    Touch t = UnityEngine.Input.GetTouch(i);
                    if (t.fingerId == lookFinger) { a = t.position; da = t.deltaPosition; }
                    if (t.fingerId == pinchFinger) { b = t.position; db = t.deltaPosition; }
                }
                float prev = ((a - da) - (b - db)).magnitude, cur = (a - b).magnitude;
                Zoom += (cur - prev) * 0.02f;
            }
        }

        void HandleMouse(float sens)
        {
            Vector2 mp = UnityEngine.Input.mousePosition;
            bool overUi = IsOverUI(mp);
            if (UnityEngine.Input.GetMouseButtonDown(1) || UnityEngine.Input.GetMouseButtonDown(0)) { mouseLast = mp; }
            if (UnityEngine.Input.GetMouseButton(1))
            {
                Look += (mp - mouseLast) * 0.25f * sens;
                mouseLast = mp;
            }
            if (UnityEngine.Input.GetMouseButtonDown(0) && !overUi) { mouseDownTime = Time.unscaledTime; mouseDownPos = mp; mouseDragged = false; }
            if (UnityEngine.Input.GetMouseButton(0) && !overUi)
            {
                PanDelta += mp - mouseLast;
                if ((mp - mouseDownPos).sqrMagnitude > 64f) mouseDragged = true;
                mouseLast = mp;
            }
            if (UnityEngine.Input.GetMouseButtonUp(0) && !overUi && !mouseDragged && Time.unscaledTime - mouseDownTime < 0.35f) Tap = mp;
            Zoom += UnityEngine.Input.mouseScrollDelta.y * 0.6f;
        }

        void HandleKeyboard()
        {
            Vector2 k = Vector2.zero;
            if (UnityEngine.Input.GetKey(KeyCode.W) || UnityEngine.Input.GetKey(KeyCode.UpArrow)) k.y += 1;
            if (UnityEngine.Input.GetKey(KeyCode.S) || UnityEngine.Input.GetKey(KeyCode.DownArrow)) k.y -= 1;
            if (UnityEngine.Input.GetKey(KeyCode.D) || UnityEngine.Input.GetKey(KeyCode.RightArrow)) k.x += 1;
            if (UnityEngine.Input.GetKey(KeyCode.A) || UnityEngine.Input.GetKey(KeyCode.LeftArrow)) k.x -= 1;
            if (k != Vector2.zero) Move = Vector2.ClampMagnitude(Move + k, 1f);
            Sprint = UnityEngine.Input.GetKey(KeyCode.LeftShift) || Move.magnitude > 0.92f;
            if (UnityEngine.Input.GetKeyDown(KeyCode.E)) pressed.Add("interact");
            if (UnityEngine.Input.GetKeyDown(KeyCode.F)) pressed.Add("vehicle");
            if (UnityEngine.Input.GetKeyDown(KeyCode.C)) pressed.Add("camera");
            if (UnityEngine.Input.GetKeyDown(KeyCode.Tab)) pressed.Add("menu");
            if (UnityEngine.Input.GetKeyDown(KeyCode.Escape)) pressed.Add("back");
            if (UnityEngine.Input.GetKeyDown(KeyCode.R)) pressed.Add("implement");
            if (UnityEngine.Input.GetKeyDown(KeyCode.M)) pressed.Add("map");
            if (UnityEngine.Input.GetKey(KeyCode.Space)) pressed.Add("brake");
        }
    }
}
