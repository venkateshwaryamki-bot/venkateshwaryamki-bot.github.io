using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Drives simulation time from real time. Default: 1 real second = 1 game
    /// minute (a day lasts 24 minutes). Time pauses while management menus are open.</summary>
    public class TimeManager : MonoBehaviour
    {
        public static readonly float[] Speeds = { 0.5f, 1f, 2f, 5f, 20f };
        public static readonly string[] SpeedLabels = { "½x", "1x", "2x", "5x", "20x" };

        FarmSimulation sim;
        double accumulator;
        public bool Paused { get; set; }
        public float GameMinutesPerSecond { get; private set; }
        public FarmSimulation Sim { get { return sim; } }

        public void Bind(FarmSimulation s) { sim = s; accumulator = 0; Paused = false; }

        public float SpeedMultiplier { get { return Speeds[Mathf.Clamp(GameSettings.TimeSpeed, 0, Speeds.Length - 1)]; } }

        void Update()
        {
            var gm = GameManager.Instance;
            if (sim == null || gm == null) return;
            bool running = gm.Mode == GameMode.Playing && !Paused && !gm.UI.IsModalOpen && !gm.Player.Busy;
            if (gm.Mode == GameMode.MainMenu) running = true; // the menu fly-over shows the day passing
            GameMinutesPerSecond = running ? SpeedMultiplier * (gm.Mode == GameMode.MainMenu ? 6f : 1f) : 0f;
            if (!running) return;
            accumulator += Time.deltaTime * GameMinutesPerSecond;
            if (accumulator >= 1.0)
            {
                long whole = (long)accumulator;
                accumulator -= whole;
                sim.AdvanceMinutes(whole);
            }
        }

        /// <summary>Fractional minute within the current game minute, for smooth sun motion.</summary>
        public float SmoothHour
        {
            get { return sim == null ? 12f : (SimCalendar.MinuteOfDay(sim.Minutes) + (float)accumulator) / 60f; }
        }

        /// <summary>Sleep until 6 AM (or for a nap) - restores energy.</summary>
        public void SleepUntilMorning()
        {
            int minuteOfDay = SimCalendar.MinuteOfDay(sim.Minutes);
            int target = 6 * 60;
            int minutes = minuteOfDay < target ? target - minuteOfDay : 1440 - minuteOfDay + target;
            var gm = GameManager.Instance;
            gm.Player.BeginAction("Sleeping", 3f, minutes, 0f, () =>
            {
                var ps = sim.State.player;
                ps.energy = 100f;
                gm.SaveLoad.Save(SaveLoadManager.AutoSlot);
                gm.UI.Toast("Good morning! " + SimCalendar.FormatDate(sim.Day) + ". Game saved.", 1);
            });
        }

        public void Nap()
        {
            var gm = GameManager.Instance;
            gm.Player.BeginAction("Sleeping", 1.5f, 120, 0f, () => { sim.State.player.energy = Mathf.Min(100f, sim.State.player.energy + 20f); });
        }
    }
}
