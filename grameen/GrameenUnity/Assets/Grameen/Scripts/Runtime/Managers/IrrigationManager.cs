using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Connects the physical pump panels, drip valves, canal gate and open well
    /// to the irrigation simulation, and shows water flowing when pumps run.</summary>
    public class IrrigationManager : MonoBehaviour
    {
        FarmSimulation sim;
        bool built;
        readonly Dictionary<string, Renderer> lamps = new Dictionary<string, Renderer>();
        readonly Dictionary<string, Transform> valveWheels = new Dictionary<string, Transform>();
        Material lampOn, lampOff, lampFault;

        public void Bind(FarmSimulation s)
        {
            sim = s;
            if (!built) Build();
        }

        void Build()
        {
            built = true;
            var w = GameManager.Instance.World;
            lampOn = MaterialLibrary.Get("lamp_on", new Color(0.2f, 1f, 0.3f), 0.8f);
            lampOff = MaterialLibrary.Get("lamp_off", new Color(0.2f, 0.25f, 0.2f), 0.5f);
            lampFault = MaterialLibrary.Get("lamp_fault", new Color(1f, 0.15f, 0.1f), 0.8f);
            SetupPanel(w.palmPumpPanel, "bw_palm");
            SetupPanel(w.mosambiPumpPanel, "bw_mosambi");
            SetupPanel(w.openWellPanel, "openwell");
            SetupValve(w.palmValveWest, "palm_w");
            SetupValve(w.palmValveEast, "palm_e");
            SetupValve(w.mosambiValve, "mosambi");
            SetupValve(w.canalMainGate, "leased_canal");
        }

        void SetupPanel(Transform anchor, string bw)
        {
            if (anchor == null) return;
            var lamp = ProcMesh.Make("Lamp", anchor, ProcMesh.Sphere, lampOff, new Vector3(0, 0.35f, 0.05f), Vector3.one * 0.09f);
            lamps[bw] = lamp.GetComponent<Renderer>();
            anchor.gameObject.AddComponent<Interactable>().Setup(PanelTitle(bw), a => PanelActions(bw, a), () => PanelStatus(bw), 2.6f);
        }

        void SetupValve(Transform anchor, string zone)
        {
            if (anchor == null) return;
            var wheel = ProcMesh.Make("Wheel", anchor, ProcMesh.Ring, MaterialLibrary.Metal(new Color(0.75f, 0.15f, 0.1f)), new Vector3(0, 0.25f, 0), Vector3.one * 0.45f, Quaternion.Euler(90, 0, 0));
            valveWheels[zone] = wheel.transform;
            anchor.gameObject.AddComponent<Interactable>().Setup("Valve", a => ValveActions(zone, a), () => ValveStatus(zone), 2.4f);
        }

        string PanelTitle(string bw)
        {
            return bw == "bw_palm" ? "Oil palm borewell starter" : (bw == "bw_mosambi" ? "Mosambi borewell starter" : "Open well pump");
        }

        public string PanelStatus(string bw)
        {
            var p = sim.Irrigation.Pump(bw);
            if (p == null) return "";
            string state = p.broken ? "MOTOR FAILED" : (sim.Irrigation.IsRunning(p, sim.Hour) ? "RUNNING" : (sim.Irrigation.IsDemanded(p, sim.Hour) && !sim.State.powerOn ? "No power" : "Off"));
            return state + " · " + sim.Irrigation.YieldLpm(p).ToString("0") + " L/min · Condition " + p.condition.ToString("0") + "%" +
                (p.scheduleEnabled ? " · Timer " + p.scheduleStartHour + ":00-" + p.scheduleEndHour + ":00" : "") + " · Today " + (p.litresToday / 1000f).ToString("0.0") + " kL";
        }

        void PanelActions(string bw, List<InteractionAction> a)
        {
            var gm = GameManager.Instance;
            var p = sim.Irrigation.Pump(bw);
            if (p == null) return;
            if (p.broken)
            {
                a.Add(new InteractionAction("Call mechanic (" + SimMath.Rupees(sim.Config.economy.pumpRepairCost) + ")", () => gm.Player.BeginAction("Mechanic repairing", 3f, 180, 0f, () =>
                {
                    if (!sim.Irrigation.Repair(bw)) gm.UI.Toast("Not enough cash for the repair.", 3);
                }), sim.Economy.CanAfford(sim.Config.economy.pumpRepairCost)));
            }
            else
            {
                a.Add(new InteractionAction(p.on ? "Switch pump OFF" : "Switch pump ON", () =>
                {
                    sim.Irrigation.SetPump(bw, !p.on);
                    gm.UI.Toast(PanelTitle(bw) + (p.on ? " switched on" + (sim.State.powerOn ? "." : " – waiting for power.") : " switched off."), 1);
                    gm.Audio.Click();
                }));
                a.Add(new InteractionAction(p.scheduleEnabled ? "Disable timer" : "Enable timer (" + p.scheduleStartHour + "-" + p.scheduleEndHour + "h)", () => { p.scheduleEnabled = !p.scheduleEnabled; sim.MarkChanged(); gm.Audio.Click(); }));
                if (p.condition < 90f) a.Add(new InteractionAction("Service pump", () => gm.Player.BeginAction("Servicing pump", 3f, 90, 4f, () =>
                {
                    if (!sim.Irrigation.Repair(bw)) gm.UI.Toast("Not enough cash.", 3);
                })));
            }
            if (p.yieldFactor < 0.99f && bw != "openwell")
                a.Add(new InteractionAction("Flush borewell (₹15,000)", () => { if (!sim.Irrigation.FlushBorewell(bw)) gm.UI.Toast("Not enough cash.", 3); }, sim.Economy.CanAfford(15000)));
            if (bw == "openwell")
            {
                var z = sim.Irrigation.Zone("leased");
                a.Add(new InteractionAction(z.valveOpen ? "Close delivery valve" : "Open delivery valve", () => { sim.Irrigation.ToggleValve("leased"); gm.Audio.Click(); }));
            }
            a.Add(new InteractionAction("Irrigation panel…", () => gm.UI.OpenPanel(UIPanel.Irrigation)));
        }

        string ValveStatus(string zoneId)
        {
            var z = sim.Irrigation.Zone(zoneId);
            if (z == null) return "";
            if (zoneId == "leased_canal") return "Canal " + (sim.State.canalFlowing ? "flowing" : "dry") + " · main gate " + (z.valveOpen ? "OPEN" : "closed");
            return z.name + " · " + (z.valveOpen ? "OPEN" : "closed") + " · source: " + (z.sourceId == IrrigationSystem.Canal ? "canal" : "borewell") +
                " · need ≈ " + (sim.Irrigation.ZoneDemandLitres(z) / 1000f).ToString("0.0") + " kL/day";
        }

        void ValveActions(string zoneId, List<InteractionAction> a)
        {
            var gm = GameManager.Instance;
            var z = sim.Irrigation.Zone(zoneId);
            if (z == null) return;
            a.Add(new InteractionAction(z.valveOpen ? "Close valve" : "Open valve", () =>
            {
                gm.Player.BeginAction("Turning valve", 1f, 2, 0.2f, () => { sim.Irrigation.ToggleValve(zoneId); gm.Audio.Click(); });
            }));
            if (z.enterprise == Enterprise.Mosambi)
                a.Add(new InteractionAction(z.sourceId == IrrigationSystem.Canal ? "Switch to borewell water" : "Switch to canal water", () => sim.Irrigation.ToggleSource(zoneId)));
        }

        void Update()
        {
            if (sim == null || !built) return;
            var w = GameManager.Instance.World;
            int hour = sim.Hour;
            foreach (var kv in lamps)
            {
                var p = sim.Irrigation.Pump(kv.Key);
                if (p == null) continue;
                kv.Value.sharedMaterial = p.broken ? ((Time.time % 1f) < 0.5f ? lampFault : lampOff) : (sim.Irrigation.IsRunning(p, hour) ? lampOn : lampOff);
            }
            SetWater(w.palmCisternWater, "bw_palm", hour);
            SetWater(w.mosambiCisternWater, "bw_mosambi", hour);
            if (w.canalWater != null) w.canalWater.SetActive(sim.State.canalFlowing);
            if (w.openWellWater != null)
            {
                var spec = sim.Irrigation.Spec("openwell");
                float level = spec != null ? Mathf.Clamp01(spec.monthlyYieldLpm[sim.Month] / Mathf.Max(1f, spec.pumpCapacityLpm)) : 0.5f;
                Vector3 lp = w.openWellWater.transform.localPosition;
                w.openWellWater.transform.localPosition = new Vector3(lp.x, Mathf.Lerp(-2.5f, 0.1f, level), lp.z);
            }
            foreach (var kv in valveWheels)
            {
                var z = sim.Irrigation.Zone(kv.Key);
                if (z == null) continue;
                float target = z.valveOpen ? 90f : 0f;
                kv.Value.localRotation = Quaternion.Slerp(kv.Value.localRotation, Quaternion.Euler(90, target, 0), Time.deltaTime * 4f);
            }
        }

        void SetWater(GameObject water, string bw, int hour)
        {
            if (water == null) return;
            var p = sim.Irrigation.Pump(bw);
            bool running = p != null && sim.Irrigation.IsRunning(p, hour);
            water.SetActive(running);
        }

        /// <summary>Overview numbers for the HUD / farm panel.</summary>
        public int RunningPumps()
        {
            int n = 0;
            foreach (var p in sim.State.pumps) if (sim.Irrigation.IsRunning(p, sim.Hour)) n++;
            return n;
        }
    }
}
