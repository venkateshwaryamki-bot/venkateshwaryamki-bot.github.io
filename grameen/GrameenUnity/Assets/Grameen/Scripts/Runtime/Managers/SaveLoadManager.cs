using System;
using System.IO;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>JSON saves in Application.persistentDataPath: one autosave slot plus three
    /// manual slots. Writes go to a temp file first so a crash never corrupts a save.</summary>
    public class SaveLoadManager : MonoBehaviour
    {
        public const int AutoSlot = 0;
        public const int SlotCount = 4; // 0 = auto, 1-3 manual
        public const float AutosaveRealSeconds = 180f;

        FarmSimulation sim;
        float autosaveTimer;

        [Serializable]
        public class SaveHeader
        {
            public string farmName;
            public int day;
            public double cash;
            public string savedAt;
            public int version;
        }

        public void Bind(FarmSimulation s) { sim = s; autosaveTimer = AutosaveRealSeconds; }

        public static string PathFor(int slot) { return System.IO.Path.Combine(Application.persistentDataPath, "grameen_slot" + slot + ".json"); }
        static string HeaderPath(int slot) { return System.IO.Path.Combine(Application.persistentDataPath, "grameen_slot" + slot + ".meta"); }

        public bool Exists(int slot) { return File.Exists(PathFor(slot)); }

        public bool Save(int slot)
        {
            if (sim == null || GameManager.Instance.Mode != GameMode.Playing) return false;
            try
            {
                string json = JsonUtility.ToJson(sim.State);
                string path = PathFor(slot), tmp = path + ".tmp";
                File.WriteAllText(tmp, json);
                if (File.Exists(path)) File.Delete(path);
                File.Move(tmp, path);
                var h = new SaveHeader { farmName = sim.State.farmName, day = sim.Day, cash = sim.State.cash, savedAt = DateTime.Now.ToString("dd MMM yyyy HH:mm"), version = sim.State.version };
                File.WriteAllText(HeaderPath(slot), JsonUtility.ToJson(h));
                return true;
            }
            catch (Exception e)
            {
                Debug.LogError("Save failed: " + e);
                if (GameManager.Instance.UI != null) GameManager.Instance.UI.Toast("Save failed: " + e.Message, 3);
                return false;
            }
        }

        public GameState Read(int slot)
        {
            try
            {
                if (!Exists(slot)) return null;
                var st = JsonUtility.FromJson<GameState>(File.ReadAllText(PathFor(slot)));
                if (st == null || st.mosambi == null || st.mosambi.Count == 0) return null;
                return st;
            }
            catch (Exception e)
            {
                Debug.LogError("Load failed: " + e);
                return null;
            }
        }

        public bool Load(int slot)
        {
            var st = Read(slot);
            if (st == null) { GameManager.Instance.UI.Toast("That save could not be read.", 3); return false; }
            GameManager.Instance.LoadGame(st);
            GameManager.Instance.UI.Toast("Loaded " + st.farmName + " – " + SimCalendar.FormatDate(st.Day), 1);
            return true;
        }

        public SaveHeader Header(int slot)
        {
            try
            {
                if (!File.Exists(HeaderPath(slot))) return Exists(slot) ? new SaveHeader { farmName = "Saved farm", savedAt = "" } : null;
                return JsonUtility.FromJson<SaveHeader>(File.ReadAllText(HeaderPath(slot)));
            }
            catch { return null; }
        }

        public void Delete(int slot)
        {
            if (File.Exists(PathFor(slot))) File.Delete(PathFor(slot));
            if (File.Exists(HeaderPath(slot))) File.Delete(HeaderPath(slot));
        }

        public string SlotName(int slot) { return slot == AutoSlot ? "Autosave" : "Slot " + slot; }

        void Update()
        {
            if (sim == null || GameManager.Instance.Mode != GameMode.Playing) return;
            autosaveTimer -= Time.unscaledDeltaTime;
            if (autosaveTimer <= 0f)
            {
                autosaveTimer = AutosaveRealSeconds;
                if (!GameManager.Instance.Player.Busy) Save(AutoSlot);
            }
        }
    }
}
