using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>In-game HUD: clock/weather, cash, energy, minimap, virtual joystick,
    /// context actions for whatever the player is facing, and tractor controls.</summary>
    public partial class UIManager
    {
        Texture2D minimap;
        const float MapX0 = -330f, MapX1 = 590f, MapZ0 = -290f, MapZ1 = 320f;

        void DrawHud()
        {
            var gm = GameManager.Instance;
            var st = sim.State;
            var w = sim.Weather.Today;

            // ---- Clock & weather (top-left)
            Rect tl = new Rect(10, 10, 330, 92);
            Block(tl);
            GUI.DrawTexture(tl, Styles.Tex(new Color(0, 0, 0, 0.5f)));
            GUI.Label(new Rect(20, 14, 320, 26), SimCalendar.FormatDate(sim.Day) + "  ·  <b>" + SimCalendar.FormatTime(sim.Minutes) + "</b>", Styles.Label);
            string wx = w.condition + "  " + w.tMax.ToString("0") + "°/" + w.tMin.ToString("0") + "°  ·  " + SimCalendar.SeasonName(SimCalendar.SeasonOf(sim.Month));
            if (!st.powerOn) wx += "  ·  <color=#ff8866>POWER CUT</color>";
            GUI.Label(new Rect(20, 38, 320, 22), wx, Styles.Small);
            float bx = 20;
            for (int i = 0; i < TimeManager.Speeds.Length; i++)
            {
                bool on = GameSettings.TimeSpeed == i;
                if (Button(new Rect(bx, 62, 46, 32), TimeManager.SpeedLabels[i], true, on ? Styles.TabOn : Styles.Button)) { GameSettings.TimeSpeed = i; GameSettings.Save(); }
                bx += 50;
            }
            if (gm.Clock.GameMinutesPerSecond <= 0f && !gm.Player.Busy) GUI.Label(new Rect(bx + 4, 66, 70, 24), "paused", Styles.Small);

            // ---- Cash & status (top-right)
            Rect tr = new Rect(W - 300, 10, 290, 92);
            Block(tr);
            GUI.DrawTexture(tr, Styles.Tex(new Color(0, 0, 0, 0.5f)));
            GUI.Label(new Rect(tr.x + 10, 12, 200, 30), SimMath.Rupees(gm.Economy.DisplayCash), Styles.Big);
            if (gm.Economy.DeltaTimer > 0f && System.Math.Abs(gm.Economy.LastDelta) >= 1)
            {
                var c = GUI.color; GUI.color = gm.Economy.LastDelta > 0 ? new Color(0.5f, 1f, 0.5f) : new Color(1f, 0.55f, 0.45f);
                GUI.Label(new Rect(tr.x + 10, 40, 200, 20), (gm.Economy.LastDelta > 0 ? "+" : "") + SimMath.Rupees(gm.Economy.LastDelta), Styles.Small);
                GUI.color = c;
            }
            GUI.Label(new Rect(tr.x + 10, 58, 60, 18), "Energy", Styles.Small);
            Bar(new Rect(tr.x + 70, 62, 110, 10), st.player.energy / 100f, new Color(0.95f, 0.75f, 0.2f));
            GUI.Label(new Rect(tr.x + 10, 76, 60, 18), "Food", Styles.Small);
            Bar(new Rect(tr.x + 70, 80, 110, 10), st.player.satiety / 100f, new Color(0.4f, 0.85f, 0.4f));
            if (Button(new Rect(tr.x + 210, 16, 70, 34), "FARM", true, Styles.Primary)) OpenPanel(UIPanel.Overview);
            if (Button(new Rect(tr.x + 196, 54, 44, 34), "Cam", true)) gm.Cam.CycleMode();
            if (Button(new Rect(tr.x + 242, 54, 44, 34), "Map", true)) gm.Cam.SetMode(gm.Cam.Mode == CameraMode.Aerial ? CameraMode.ThirdPerson : CameraMode.Aerial);

            // ---- Alerts (top centre)
            if (gm.Farm.Alerts.Count > 0)
            {
                var a = gm.Farm.Alerts[0];
                float aw = Mathf.Min(420f, W - 680f);
                if (aw > 160f)
                {
                    Rect ar = new Rect(W * 0.5f - aw * 0.5f, 10, aw, 30);
                    GUI.DrawTexture(ar, Styles.Tex(SeverityColor(a.Value)));
                    GUI.Label(ar, a.Key + (gm.Farm.Alerts.Count > 1 ? "  (+" + (gm.Farm.Alerts.Count - 1) + ")" : ""), Styles.Center);
                }
            }

            DrawMinimap(new Rect(W - 170, 108, 160, 106));

            if (gm.Player.Busy) DrawBusy();
            else if (gm.Player.InVehicle) DrawVehicleControls();
            else if (gm.Cam.Mode == CameraMode.Aerial) DrawAerialHint();
            else DrawInteraction();

            DrawJoystick();
        }

        void DrawBusy()
        {
            var p = GameManager.Instance.Player;
            Rect r = new Rect(W * 0.5f - 180, H - 110, 360, 56);
            GUI.DrawTexture(r, Styles.Tex(new Color(0, 0, 0, 0.6f)));
            GUI.Label(new Rect(r.x + 12, r.y + 4, r.width - 24, 24), p.ActionLabel + "…", Styles.Center);
            Bar(new Rect(r.x + 12, r.y + 32, r.width - 24, 14), p.ActionProgress, new Color(0.95f, 0.7f, 0.2f));
        }

        void DrawAerialHint()
        {
            Rect r = new Rect(W * 0.5f - 230, H - 60, 460, 44);
            GUI.DrawTexture(r, Styles.Tex(new Color(0, 0, 0, 0.55f)));
            GUI.Label(r, "Aerial view – drag to pan, pinch to zoom, tap a tree to inspect", Styles.Center);
            if (Button(new Rect(W - 150, H - 70, 140, 54), "Back to player", true, Styles.Primary)) GameManager.Instance.Cam.SetMode(CameraMode.ThirdPerson);
        }

        void DrawInteraction()
        {
            var gm = GameManager.Instance;
            var it = gm.Interactor;
            float bw = 210, bh = 50;
            float x = W - bw - 14, y = H - 14;
            // Tractor shortcut
            bool nearTractor = Vector3.Distance(gm.Player.transform.position, gm.Tractor.transform.position) < 4.5f;
            if (it.Current == null)
            {
                if (nearTractor && Button(new Rect(x, y - bh, bw, bh), "Drive tractor", true, Styles.Primary)) gm.Tractor.Enter();
                return;
            }
            int n = Mathf.Min(it.Actions.Count, 5);
            for (int i = n - 1; i >= 0; i--)
            {
                var a = it.Actions[i];
                y -= bh + 6;
                if (Button(new Rect(x, y, bw, bh), a.label, a.enabled, i == 0 ? Styles.Primary : Styles.Button) && a.callback != null) a.callback();
            }
            // Target card
            string sub = it.Current.Subtitle;
            float cw = 360;
            float ch = 30 + (string.IsNullOrEmpty(sub) ? 0 : Styles.Small.CalcHeight(new GUIContent(sub), cw - 20));
            Rect card = new Rect(W - cw - 14, y - ch - 8, cw, ch);
            Block(card);
            GUI.DrawTexture(card, Styles.Tex(new Color(0, 0, 0, 0.6f)));
            GUI.Label(new Rect(card.x + 10, card.y + 4, cw - 20, 24), "<b>" + it.Current.Title + "</b>", Styles.Label);
            if (!string.IsNullOrEmpty(sub)) GUI.Label(new Rect(card.x + 10, card.y + 28, cw - 20, ch - 28), sub, Styles.Small);
        }

        void DrawVehicleControls()
        {
            var gm = GameManager.Instance;
            var t = gm.Tractor;
            var st = sim.State.tractor;
            Rect info = new Rect(W - 260, H - 260, 246, 70);
            Block(info);
            GUI.DrawTexture(info, Styles.Tex(new Color(0, 0, 0, 0.55f)));
            GUI.Label(new Rect(info.x + 10, info.y + 4, 230, 26), t.SpeedKmh.ToString("0") + " km/h" + (t.RotavatorDown ? "  · TILLING" : ""), Styles.Big);
            GUI.Label(new Rect(info.x + 10, info.y + 34, 50, 20), "Fuel", Styles.Small);
            Bar(new Rect(info.x + 52, info.y + 38, 180, 10), st.fuel / st.fuelCapacity, st.fuel < 8f ? new Color(0.9f, 0.3f, 0.2f) : new Color(0.9f, 0.7f, 0.2f));
            GUI.Label(new Rect(info.x + 10, info.y + 50, 230, 20), "Condition " + st.condition.ToString("0") + "% · " + (string.IsNullOrEmpty(st.hitched) ? "no implement" : st.hitched), Styles.Small);

            float bw = 120, bh = 70;
            // Brake is a hold button.
            Rect brake = new Rect(W - bw - 14, H - bh - 14, bw, bh);
            Block(brake);
            if (GUI.RepeatButton(brake, "BRAKE", Styles.Danger)) gm.Input.Press("brake");
            if (Button(new Rect(W - 2 * bw - 24, H - bh - 14, bw, bh), "Get out")) t.Exit();
            if (st.hitched == "rotavator" && Button(new Rect(W - 2 * bw - 24, H - 2 * bh - 24, 2 * bw + 10, 54), t.RotavatorDown ? "Raise rotavator" : "Lower rotavator (till)", true, t.RotavatorDown ? Styles.Danger : Styles.Primary)) t.ToggleRotavator();
        }

        void DrawJoystick()
        {
            var input = GameManager.Instance.Input;
            if (!input.JoystickActive)
            {
                if (Application.isMobilePlatform && !GameManager.Instance.Player.Busy)
                {
                    float r0 = input.JoystickRadius / Scale;
                    var c0 = GUI.color; GUI.color = new Color(1, 1, 1, 0.18f);
                    GUI.DrawTexture(new Rect(40, H - 40 - r0 * 2, r0 * 2, r0 * 2), Styles.Tex(Color.white));
                    GUI.color = c0;
                    GUI.Label(new Rect(40, H - 40 - r0 - 10, r0 * 2, 20), "move", Styles.Center);
                }
                return;
            }
            float r = input.JoystickRadius / Scale;
            Vector2 o = input.JoystickOrigin / Scale, k = input.JoystickKnob / Scale;
            var c = GUI.color;
            GUI.color = new Color(1, 1, 1, 0.22f);
            GUI.DrawTexture(new Rect(o.x - r, o.y - r, 2 * r, 2 * r), Styles.Tex(Color.white));
            GUI.color = new Color(1, 1, 1, 0.65f);
            GUI.DrawTexture(new Rect(k.x - 26, k.y - 26, 52, 52), Styles.Tex(Color.white));
            GUI.color = c;
        }

        // ------------------------------------------------------------------ minimap
        void BuildMinimap()
        {
            int tw = 184, th = 122;
            minimap = new Texture2D(tw, th, TextureFormat.RGBA32, false) { filterMode = FilterMode.Bilinear, hideFlags = HideFlags.DontSave };
            var px = new Color[tw * th];
            for (int y = 0; y < th; y++)
                for (int x = 0; x < tw; x++)
                {
                    float wx = Mathf.Lerp(MapX0, MapX1, x / (float)tw), wz = Mathf.Lerp(MapZ0, MapZ1, y / (float)th);
                    Color c = new Color(0.42f, 0.5f, 0.28f);
                    if (wx > -16 && wx < 224 && wz > 57 && wz < 238) c = new Color(0.2f, 0.32f, 0.15f);           // oil palm
                    if (wx > 42 && wx < 168 && wz > -46 && wz < 46) c = new Color(0.55f, 0.45f, 0.18f);          // mosambi
                    if (wx > -218 && wx < -14 && wz > -203 && wz < -67) c = new Color(0.55f, 0.45f, 0.3f);       // leased
                    if (wx > -30 && wx < 34 && wz > -26 && wz < 12) c = new Color(0.8f, 0.7f, 0.55f);            // farmstead
                    if (wx > 320 && wx < 500 && wz > -100 && wz < -20) c = new Color(0.75f, 0.55f, 0.45f);       // village
                    if (Mathf.Abs(wz - WorldBuilder.VillageRoadZ) < 3.5f) c = new Color(0.25f, 0.25f, 0.27f);  // road
                    if (Mathf.Abs(wx - WorldBuilder.FarmRoadX) < 2.5f && wz > WorldBuilder.VillageRoadZ && wz < 245) c = new Color(0.7f, 0.5f, 0.35f);
                    if (Mathf.Abs(wz + 207f) < 1.5f && wx > -238 && wx < 2) c = new Color(0.3f, 0.5f, 0.75f);   // canal
                    px[y * tw + x] = c;
                }
            minimap.SetPixels(px);
            minimap.Apply();
        }

        void DrawMinimap(Rect r)
        {
            if (minimap == null) BuildMinimap();
            Block(r);
            GUI.DrawTexture(new Rect(r.x - 2, r.y - 2, r.width + 4, r.height + 4), Styles.Tex(new Color(0, 0, 0, 0.6f)));
            GUI.DrawTexture(r, minimap);
            var gm = GameManager.Instance;
            Vector3 p = gm.Player.InVehicle ? gm.Tractor.transform.position : gm.Player.transform.position;
            Dot(r, p, 6, new Color(1f, 0.95f, 0.2f));
            if (!gm.Player.InVehicle) Dot(r, gm.Tractor.transform.position, 5, new Color(0.9f, 0.15f, 0.1f));
            if (GUI.Button(r, GUIContent.none, GUIStyle.none)) OpenPanel(UIPanel.Overview);
        }

        void Dot(Rect r, Vector3 world, float size, Color c)
        {
            float u = Mathf.InverseLerp(MapX0, MapX1, world.x), v = Mathf.InverseLerp(MapZ0, MapZ1, world.z);
            GUI.DrawTexture(new Rect(r.x + u * r.width - size * 0.5f, r.y + (1f - v) * r.height - size * 0.5f, size, size), Styles.Tex(c));
        }
    }
}
