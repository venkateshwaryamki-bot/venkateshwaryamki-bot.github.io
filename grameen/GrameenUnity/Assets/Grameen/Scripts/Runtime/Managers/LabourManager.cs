using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Visible farm workers. Each hired worker in the simulation gets a
    /// procedural villager who walks to the tree the simulation says they are
    /// working on, works there, and leaves at the end of the day.</summary>
    public class LabourManager : MonoBehaviour
    {
        class Npc { public string id; public CharacterRig rig; public Vector3 target; public bool working; }

        FarmSimulation sim;
        readonly Dictionary<string, Npc> npcs = new Dictionary<string, Npc>();
        readonly List<string> remove = new List<string>();
        static readonly Vector3 Gate = new Vector3(-14f, 0f, -52f);

        public void Bind(FarmSimulation s)
        {
            sim = s;
            foreach (var n in npcs.Values) Destroy(n.rig.gameObject);
            npcs.Clear();
        }

        public bool AnyNpcNear(Vector3 p, float r)
        {
            foreach (var n in npcs.Values)
                if (n.rig.gameObject.activeSelf && (n.rig.transform.position - p).sqrMagnitude < r * r) return true;
            return false;
        }

        CharacterRig.Outfit OutfitFor(Worker w)
        {
            int h = w.name.GetHashCode() & 0x7fffffff;
            bool female = System.Array.IndexOf(new[] { "Lakshmi", "Pochamma", "Saritha", "Renuka", "Padma", "Bhagya", "Manemma", "Swapna", "Sailu" }, w.name) >= 0;
            Color[] tops = { new Color(0.85f, 0.3f, 0.2f), new Color(0.2f, 0.5f, 0.7f), new Color(0.9f, 0.75f, 0.2f), new Color(0.5f, 0.2f, 0.5f), new Color(0.9f, 0.9f, 0.85f), new Color(0.2f, 0.55f, 0.3f) };
            var o = new CharacterRig.Outfit
            {
                skin = Color.Lerp(new Color(0.45f, 0.3f, 0.2f), new Color(0.62f, 0.44f, 0.3f), (h % 100) / 100f),
                top = tops[h % tops.Length],
                bottom = female ? tops[(h / 7) % tops.Length] : new Color(0.92f, 0.9f, 0.85f),
                head = new Color(0.08f, 0.07f, 0.06f),
                saree = female,
                turban = !female && h % 3 == 0,
                cap = w.supervisor
            };
            return o;
        }

        void Update()
        {
            if (sim == null) return;
            var st = sim.State;
            int minute = SimCalendar.MinuteOfDay(sim.Minutes);
            bool workHours = minute >= (LabourSystem.WorkStartHour - 1) * 60 && minute < LabourSystem.WorkEndHour * 60 + 30;
            float gameMinPerSec = GameManager.Instance.Clock.GameMinutesPerSecond;

            foreach (var w in st.workers)
            {
                Npc n;
                if (!npcs.TryGetValue(w.id, out n))
                {
                    n = new Npc { id = w.id };
                    n.rig = CharacterRig.Build(transform, OutfitFor(w), w.supervisor ? 1.74f : 1.62f + (w.name.Length % 4) * 0.03f);
                    n.rig.name = "Worker_" + w.name;
                    n.rig.transform.position = Gate;
                    var it = n.rig.gameObject.AddComponent<Interactable>();
                    var worker = w;
                    it.Setup(w.name, a => WorkerActions(worker, a), () => worker.status + (worker.supervisor ? " · Supervisor" : " · " + LabourSystem.TaskName(worker.task)) + " · " + worker.contractDaysLeft + " day(s) left", 2.2f);
                    it.focusOffset = Vector3.up;
                    npcs[w.id] = n;
                }
                bool visible = w.presentToday && workHours && w.status != "Gone home";
                if (n.rig.gameObject.activeSelf != visible) n.rig.gameObject.SetActive(visible);
                if (!visible) { n.rig.transform.position = Gate; continue; }

                n.target = new Vector3(w.x, 0f, w.z);
                if (w.supervisor) n.target = SupervisorSpot(w);
                Vector3 pos = n.rig.transform.position;
                Vector3 d = n.target - pos; d.y = 0f;
                float dist = d.magnitude;
                // Walk speed scales with game speed so workers keep up with the sim.
                float speed = Mathf.Clamp(1.3f * Mathf.Max(1f, gameMinPerSec), 1.3f, 30f);
                if (dist > 1.2f)
                {
                    if (dist > 80f) pos = n.target - d.normalized * 1.2f; // fast-forwarded: snap close
                    else pos += d / dist * Mathf.Min(dist, speed * Time.deltaTime);
                    n.rig.transform.rotation = Quaternion.Slerp(n.rig.transform.rotation, Quaternion.LookRotation(d), Time.deltaTime * 6f);
                    n.rig.SetSpeed(Mathf.Min(speed, 2f));
                    n.rig.SetWorking(false);
                }
                else
                {
                    n.rig.SetSpeed(0f);
                    bool lunch = sim.Hour == LabourSystem.LunchHour;
                    n.rig.SetWorking(!lunch && !w.supervisor && w.task != WorkerTask.Idle && sim.Hour >= LabourSystem.WorkStartHour);
                }
                pos.y = WorldBuilder.Height(pos.x, pos.z);
                n.rig.transform.position = pos;
            }

            remove.Clear();
            foreach (var kv in npcs)
            {
                bool exists = false;
                foreach (var w in st.workers) if (w.id == kv.Key) { exists = true; break; }
                if (!exists) remove.Add(kv.Key);
            }
            foreach (var id in remove) { Destroy(npcs[id].rig.gameObject); npcs.Remove(id); }
        }

        Vector3 SupervisorSpot(Worker sup)
        {
            // Stands near the first busy worker, otherwise near the farmhouse yard.
            foreach (var w in sim.State.workers)
                if (!w.supervisor && w.presentToday && w.task != WorkerTask.Idle) return new Vector3(w.x + 2.5f, 0, w.z - 2f);
            return new Vector3(-4f, 0f, -16f);
        }

        void WorkerActions(Worker w, List<InteractionAction> a)
        {
            var gm = GameManager.Instance;
            a.Add(new InteractionAction("Manage labour…", () => gm.UI.OpenPanel(UIPanel.Labour)));
            if (!w.supervisor)
            {
                if (w.task != WorkerTask.HarvestMosambi) a.Add(new InteractionAction("Harvest mosambi", () => sim.Labour.Reassign(w, WorkerTask.HarvestMosambi, Enterprise.Mosambi)));
                if (w.task != WorkerTask.HarvestPalm) a.Add(new InteractionAction("Harvest FFB", () => sim.Labour.Reassign(w, WorkerTask.HarvestPalm, Enterprise.OilPalm)));
            }
            a.Add(new InteractionAction("Dismiss", () => { sim.Labour.Dismiss(w); gm.UI.Toast(w.name + " dismissed.", 0); }));
        }

        public int VisibleCount
        {
            get { int c = 0; foreach (var n in npcs.Values) if (n.rig.gameObject.activeSelf) c++; return c; }
        }
    }
}
