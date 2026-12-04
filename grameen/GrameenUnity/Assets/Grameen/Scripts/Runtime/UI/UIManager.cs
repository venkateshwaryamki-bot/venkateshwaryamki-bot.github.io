using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    public enum UIPanel { None, Overview, Trees, Irrigation, Labour, Inventory, Market, Finance, Bank, Machinery, Build, Journal, Weather, Goals, SaveLoad, Settings }
    enum Dialog { None, TreeInspector, PlotInspector, Sell, Shop }

    /// <summary>All UI is immediate-mode (IMGUI) so the project needs no prefabs, fonts
    /// or UI packages. Everything is laid out in a 720-pixel-high virtual canvas and
    /// scaled to the device. Split across partial files: HUD, panels and dialogs.</summary>
    public partial class UIManager : MonoBehaviour
    {
        public const float VirtualHeight = 720f;
        public static float Scale = 1f;

        FarmSimulation sim;
        GameMode mode;
        UIPanel panel = UIPanel.None, shownPanel = UIPanel.None;
        Dialog dialog = Dialog.None, shownDialog = Dialog.None;
        GameMode shownMode;
        float W, H; // virtual canvas size

        struct ToastMsg { public string text; public int severity; public float time; }
        readonly List<ToastMsg> toasts = new List<ToastMsg>();

        // dialog state
        bool inspectPalm; int inspectIndex = -1;
        FieldPlot inspectPlot;
        BuyerType sellBuyer;
        ShopKind shopKind;
        string newFarmName = "Yamki Farm";
        Vector2 scroll, scroll2;

        public bool IsModalOpen { get { return mode == GameMode.MainMenu || panel != UIPanel.None || dialog != Dialog.None; } }

        public void Bind(FarmSimulation s, GameMode m)
        {
            sim = s; mode = m;
            panel = UIPanel.None; dialog = Dialog.None;
            toasts.Clear();
        }

        // ------------------------------------------------------------------ API
        public void Toast(string text, int severity = 0)
        {
            if (mode != GameMode.Playing || string.IsNullOrEmpty(text)) return;
            for (int i = 0; i < toasts.Count; i++) if (toasts[i].text == text) { toasts.RemoveAt(i); break; }
            toasts.Add(new ToastMsg { text = text, severity = severity, time = Time.unscaledTime });
            if (toasts.Count > 5) toasts.RemoveAt(0);
        }

        public void OpenPanel(UIPanel p) { if (mode != GameMode.Playing) return; dialog = Dialog.None; panel = p; scroll = scroll2 = Vector2.zero; GameManager.Instance.Audio.Click(); }
        public void ClosePanel() { panel = UIPanel.None; GameManager.Instance.Trees.ClearSelection(); }

        public void OpenTreeInspector(bool palm, int index)
        {
            inspectPalm = palm; inspectIndex = index; dialog = Dialog.TreeInspector; panel = UIPanel.None; scroll = Vector2.zero;
        }

        public void OpenPlotInspector(FieldPlot p) { inspectPlot = p; dialog = Dialog.PlotInspector; panel = UIPanel.None; scroll = Vector2.zero; }
        public void OpenSell(BuyerType b) { sellBuyer = b; dialog = Dialog.Sell; panel = UIPanel.None; scroll = Vector2.zero; sellQty.Clear(); }
        public void OpenShop(ShopKind k) { shopKind = k; dialog = Dialog.Shop; panel = UIPanel.None; scroll = Vector2.zero; }
        void CloseDialog() { dialog = Dialog.None; GameManager.Instance.Trees.ClearSelection(); }

        // ------------------------------------------------------------------ frame
        void Update()
        {
            var gm = GameManager.Instance;
            if (gm == null || sim == null || mode != GameMode.Playing) return;
            var input = gm.Input;
            if (input.Pressed("back"))
            {
                if (dialog != Dialog.None) CloseDialog();
                else if (panel != UIPanel.None) ClosePanel();
                else if (gm.Cam.Mode == CameraMode.Aerial) gm.Cam.SetMode(CameraMode.ThirdPerson);
                else panel = UIPanel.Overview;
            }
            if (input.Pressed("menu")) { if (panel == UIPanel.None) OpenPanel(UIPanel.Overview); else ClosePanel(); }
            if (IsModalOpen) return;
            if (input.Pressed("camera")) gm.Cam.CycleMode();
            if (input.Pressed("map")) { if (gm.Cam.Mode == CameraMode.Aerial) gm.Cam.SetMode(CameraMode.ThirdPerson); else gm.Cam.SetMode(CameraMode.Aerial); }
            if (input.Pressed("vehicle") && !gm.Player.InVehicle && !gm.Player.Busy && Vector3.Distance(gm.Player.transform.position, gm.Tractor.transform.position) < 4.5f) gm.Tractor.Enter();
        }

        void OnGUI()
        {
            var gm = GameManager.Instance;
            if (gm == null || sim == null) return;
            Scale = Mathf.Max(0.5f, Screen.height / VirtualHeight * GameSettings.UiScale);
            W = Screen.width / Scale; H = Screen.height / Scale;
            GUI.matrix = Matrix4x4.TRS(Vector3.zero, Quaternion.identity, new Vector3(Scale, Scale, 1f));
            Styles.Ensure();
            GUI.skin.label.wordWrap = true;
            // GUILayout needs the same controls in the Layout and Repaint passes, so
            // screen changes made by a click take effect from the next Layout pass.
            if (Event.current.type == EventType.Layout) { shownPanel = panel; shownDialog = dialog; shownMode = mode; }

            if (shownMode == GameMode.MainMenu) { DrawMainMenu(); return; }

            DrawHud();
            if (shownPanel != UIPanel.None) { BlockAll(); DrawPanel(); }
            if (shownDialog != Dialog.None) { BlockAll(); DrawDialog(); }
            DrawToasts();
            if (GameSettings.ShowFps) GUI.Label(new Rect(W * 0.5f - 40, H - 22, 80, 20), (1f / Mathf.Max(0.001f, Time.smoothDeltaTime)).ToString("0") + " fps", Styles.Small);
        }

        // ------------------------------------------------------------------ helpers
        void Block(Rect r)
        {
            if (Event.current.type != EventType.Repaint) return;
            GameManager.Instance.Input.Block(new Rect(r.x * Scale, r.y * Scale, r.width * Scale, r.height * Scale));
        }

        void BlockAll() { Block(new Rect(0, 0, W, H)); }

        bool Button(Rect r, string text, bool enabled = true, GUIStyle style = null)
        {
            Block(r);
            bool was = GUI.enabled;
            GUI.enabled = was && enabled;
            bool clicked = GUI.Button(r, text, style ?? Styles.Button);
            GUI.enabled = was;
            if (clicked) GameManager.Instance.Audio.Click();
            return clicked;
        }

        bool LButton(string text, bool enabled = true, float height = 40f, GUIStyle style = null, float width = -1f)
        {
            bool was = GUI.enabled;
            GUI.enabled = was && enabled;
            bool clicked = width > 0 ? GUILayout.Button(text, style ?? Styles.Button, GUILayout.Height(height), GUILayout.Width(width))
                                     : GUILayout.Button(text, style ?? Styles.Button, GUILayout.Height(height));
            GUI.enabled = was;
            if (clicked) GameManager.Instance.Audio.Click();
            return clicked;
        }

        static void Bar(Rect r, float v, Color c)
        {
            GUI.DrawTexture(r, Styles.Tex(new Color(0, 0, 0, 0.45f)));
            GUI.DrawTexture(new Rect(r.x + 1, r.y + 1, (r.width - 2) * Mathf.Clamp01(v), r.height - 2), Styles.Tex(c));
        }

        static void LBar(float v, Color c, float height = 12f)
        {
            Rect r = GUILayoutUtility.GetRect(10, height, GUILayout.ExpandWidth(true));
            Bar(r, v, c);
        }

        static Color HealthColor(float h) { return h > 75f ? new Color(0.3f, 0.8f, 0.3f) : (h > 50f ? new Color(0.9f, 0.8f, 0.2f) : new Color(0.9f, 0.3f, 0.2f)); }
        static Color WaterColor(float m) { return m < 0.3f ? new Color(0.9f, 0.45f, 0.2f) : (m > 1.05f ? new Color(0.3f, 0.3f, 0.9f) : new Color(0.25f, 0.6f, 0.95f)); }
        static string Pct(float v) { return (v * 100f).ToString("0") + "%"; }

        static Color SeverityColor(int s)
        {
            switch (s) { case 1: return new Color(0.2f, 0.55f, 0.25f, 0.92f); case 2: return new Color(0.75f, 0.5f, 0.05f, 0.92f); case 3: return new Color(0.7f, 0.15f, 0.1f, 0.94f); default: return new Color(0.12f, 0.14f, 0.16f, 0.9f); }
        }

        void DrawToasts()
        {
            float y = 70f;
            for (int i = toasts.Count - 1; i >= 0; i--)
            {
                var t = toasts[i];
                float age = Time.unscaledTime - t.time;
                float life = t.severity >= 2 ? 7f : 4.5f;
                if (age > life) { toasts.RemoveAt(i); continue; }
                float a = Mathf.Clamp01((life - age) * 2f);
                var c = SeverityColor(t.severity); c.a *= a;
                float w = Mathf.Min(460f, W * 0.4f);
                float h = Styles.Toast.CalcHeight(new GUIContent(t.text), w - 16f) + 12f;
                Rect r = new Rect(W * 0.5f - w * 0.5f, y, w, h);
                GUI.DrawTexture(r, Styles.Tex(c));
                var col = GUI.color; GUI.color = new Color(1, 1, 1, a);
                GUI.Label(new Rect(r.x + 8, r.y + 6, r.width - 16, r.height - 12), t.text, Styles.Toast);
                GUI.color = col;
                y += h + 6f;
                if (y > H * 0.45f) break;
            }
        }
    }

    /// <summary>Lazily created GUI styles and solid-colour textures.</summary>
    static class Styles
    {
        public static GUIStyle Button, Primary, Danger, Tab, TabOn, Label, Small, Bold, Title, Header, Toast, Panel, Box, Big, Center, Right;
        static readonly Dictionary<Color, Texture2D> texCache = new Dictionary<Color, Texture2D>();
        static bool ready;

        public static Texture2D Tex(Color c)
        {
            Texture2D t;
            if (texCache.TryGetValue(c, out t) && t != null) return t;
            t = new Texture2D(1, 1) { hideFlags = HideFlags.DontSave };
            t.SetPixel(0, 0, c); t.Apply();
            texCache[c] = t;
            return t;
        }

        static GUIStyle Btn(Color normal, Color hover, Color active)
        {
            var s = new GUIStyle(GUI.skin.button);
            s.normal.background = Tex(normal); s.hover.background = Tex(hover); s.active.background = Tex(active);
            s.focused.background = Tex(normal); s.onNormal.background = Tex(active);
            s.normal.textColor = s.hover.textColor = s.active.textColor = s.focused.textColor = Color.white;
            s.fontSize = 16; s.wordWrap = true; s.padding = new RectOffset(8, 8, 6, 6); s.margin = new RectOffset(3, 3, 3, 3);
            s.border = new RectOffset(0, 0, 0, 0);
            return s;
        }

        public static void Ensure()
        {
            if (ready && Button != null && Button.normal.background != null) return;
            ready = true;
            Button = Btn(new Color(0.16f, 0.2f, 0.18f, 0.92f), new Color(0.24f, 0.3f, 0.26f, 0.95f), new Color(0.35f, 0.45f, 0.3f, 1f));
            Primary = Btn(new Color(0.16f, 0.5f, 0.22f, 0.95f), new Color(0.2f, 0.6f, 0.26f, 1f), new Color(0.12f, 0.4f, 0.18f, 1f));
            Danger = Btn(new Color(0.6f, 0.16f, 0.12f, 0.95f), new Color(0.7f, 0.2f, 0.15f, 1f), new Color(0.5f, 0.12f, 0.1f, 1f));
            Tab = Btn(new Color(0.12f, 0.14f, 0.13f, 0.0f), new Color(0.25f, 0.3f, 0.26f, 0.8f), new Color(0.35f, 0.45f, 0.3f, 1f));
            Tab.alignment = TextAnchor.MiddleLeft;
            TabOn = Btn(new Color(0.85f, 0.6f, 0.15f, 1f), new Color(0.85f, 0.6f, 0.15f, 1f), new Color(0.85f, 0.6f, 0.15f, 1f));
            TabOn.alignment = TextAnchor.MiddleLeft;
            Label = new GUIStyle(GUI.skin.label) { fontSize = 16, wordWrap = true, richText = true };
            Label.normal.textColor = new Color(0.95f, 0.95f, 0.92f);
            Small = new GUIStyle(Label) { fontSize = 13 };
            Small.normal.textColor = new Color(0.82f, 0.84f, 0.8f);
            Bold = new GUIStyle(Label) { fontStyle = FontStyle.Bold };
            Title = new GUIStyle(Label) { fontSize = 26, fontStyle = FontStyle.Bold };
            Title.normal.textColor = new Color(1f, 0.82f, 0.35f);
            Header = new GUIStyle(Label) { fontSize = 19, fontStyle = FontStyle.Bold };
            Header.normal.textColor = new Color(1f, 0.85f, 0.45f);
            Big = new GUIStyle(Label) { fontSize = 22, fontStyle = FontStyle.Bold };
            Toast = new GUIStyle(Label) { fontSize = 15 };
            Center = new GUIStyle(Label) { alignment = TextAnchor.MiddleCenter };
            Right = new GUIStyle(Label) { alignment = TextAnchor.MiddleRight };
            Panel = new GUIStyle(GUI.skin.box);
            Panel.normal.background = Tex(new Color(0.07f, 0.09f, 0.08f, 0.94f));
            Panel.padding = new RectOffset(14, 14, 12, 12);
            Box = new GUIStyle(GUI.skin.box);
            Box.normal.background = Tex(new Color(1f, 1f, 1f, 0.06f));
            Box.padding = new RectOffset(10, 10, 8, 8); Box.margin = new RectOffset(2, 2, 4, 4);
        }
    }
}
