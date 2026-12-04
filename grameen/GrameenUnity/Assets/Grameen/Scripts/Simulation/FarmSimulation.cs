using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    /// <summary>Every simulation subsystem implements this. Systems are small and
    /// independent; FarmSimulation only sequences their ticks.</summary>
    public interface ISimSystem
    {
        void Attach(FarmSimulation sim);
        /// <summary>Called at midnight, after the date has rolled over.</summary>
        void OnDayStart();
        /// <summary>Called once per elapsed game hour (hour = the hour that just elapsed, 0-23).</summary>
        void OnHour(int hour);
    }

    /// <summary>Owns the GameState and the ordered list of systems. Contains no
    /// gameplay rules of its own - those live in the systems.</summary>
    public class FarmSimulation
    {
        public SimConfig Config { get; private set; }
        public GameState State { get; private set; }

        public readonly WeatherSystem Weather = new WeatherSystem();
        public readonly IrrigationSystem Irrigation = new IrrigationSystem();
        public readonly MosambiSystem Mosambi = new MosambiSystem();
        public readonly OilPalmSystem Palms = new OilPalmSystem();
        public readonly FieldSystem Fields = new FieldSystem();
        public readonly InventorySystem Inventory = new InventorySystem();
        public readonly EconomySystem Economy = new EconomySystem();
        public readonly MarketSystem Market = new MarketSystem();
        public readonly LabourSystem Labour = new LabourSystem();
        public readonly EventSystem Events = new EventSystem();
        public readonly ProgressionSystem Progression = new ProgressionSystem();

        readonly List<ISimSystem> systems = new List<ISimSystem>();

        /// <summary>Raised after each elapsed hour (arg: hour that elapsed).</summary>
        public event Action<int> HourPassed;
        /// <summary>Raised at the start of each new day (arg: day index).</summary>
        public event Action<int> DayStarted;
        public event Action<JournalEntry> Notified;
        /// <summary>Raised whenever the player or a worker changed something visible (trees, plots, money...).</summary>
        public event Action StateChanged;

        public int Day { get { return State.Day; } }
        public long Minutes { get { return State.totalMinutes; } }
        public int Hour { get { return SimCalendar.MinuteOfDay(State.totalMinutes) / 60; } }
        public int Month { get { return SimCalendar.Month(Day); } }
        public SimRandom Rng { get { return State.rng; } }

        FarmSimulation(SimConfig config, GameState state)
        {
            Config = config;
            State = state;
            // Order matters: weather first, then water, then biology, then people & money.
            systems.Add(Weather);
            systems.Add(Irrigation);
            systems.Add(Mosambi);
            systems.Add(Palms);
            systems.Add(Fields);
            systems.Add(Inventory);
            systems.Add(Market);
            systems.Add(Labour);
            systems.Add(Economy);
            systems.Add(Events);
            systems.Add(Progression);
            foreach (var s in systems) s.Attach(this);
        }

        public static FarmSimulation Load(SimConfig config, GameState state)
        {
            config.InvalidateLookups();
            var sim = new FarmSimulation(config, state);
            sim.Weather.FillForecast();
            return sim;
        }

        public static FarmSimulation NewGame(SimConfig config, int seed)
        {
            var st = new GameState();
            st.rng = new SimRandom(seed);
            st.startDay = SimCalendar.FromDate(config.startYear, config.startMonth, config.startDay);
            st.totalMinutes = (long)st.startDay * SimCalendar.MinutesPerDay + config.startHour * 60;
            st.cash = config.economy.startingCash;
            st.loanOutstanding = config.economy.startingLoan;
            st.nextLeaseRentDay = SimCalendar.FromDate(config.startYear, 5, 1);
            st.nextLoanDueDay = SimCalendar.FromDate(config.startYear, 2, 31);
            st.ownedMachines.Add("tractor");
            st.ownedMachines.Add("trailer");
            st.canalFlowing = true;

            var sim = new FarmSimulation(config, st);
            FarmLayout.Populate(sim);
            sim.Inventory.Add("urea", 90); sim.Inventory.Add("dap", 50); sim.Inventory.Add("mop", 50);
            sim.Inventory.Add("micro", 5); sim.Inventory.Add("insecticide", 2); sim.Inventory.Add("fungicide", 1);
            sim.Inventory.Add("diesel", 40); sim.Inventory.Add("groceries", 14);
            foreach (var item in config.items)
                if (item.category == ItemCategory.Produce) st.prices.Add(new MarketPrice { itemId = item.id, multiplier = 1f });
            sim.Weather.FillForecast();
            sim.Journal("Welcome to " + st.farmName + ". The Mrig bahar mosambi crop is nearly ready - inspect the orchard and start harvesting.", 1);
            sim.Journal("Tip: after harvest, keep the orchard dry for 3 weeks, then irrigate before end of February to trigger Ambe bahar flowering.", 0);
            return sim;
        }

        /// <summary>Advances simulated time, firing hour and day ticks for every boundary crossed.</summary>
        public void AdvanceMinutes(long minutes)
        {
            if (minutes <= 0) return;
            long target = State.totalMinutes + minutes;
            while (true)
            {
                long nextHour = (State.totalMinutes / 60 + 1) * 60;
                if (nextHour > target) break;
                State.totalMinutes = nextHour;
                int elapsedHour = (int)((nextHour / 60 - 1) % 24);
                foreach (var s in systems) s.OnHour(elapsedHour);
                if (HourPassed != null) HourPassed(elapsedHour);
                if (SimCalendar.MinuteOfDay(nextHour) == 0)
                {
                    foreach (var s in systems) s.OnDayStart();
                    if (DayStarted != null) DayStarted(Day);
                }
            }
            State.totalMinutes = target;
        }

        public void Journal(string text, int severity = 0)
        {
            var e = new JournalEntry { day = Day, minute = SimCalendar.MinuteOfDay(State.totalMinutes), text = text, severity = severity };
            State.journal.Add(e);
            if (State.journal.Count > 400) State.journal.RemoveRange(0, State.journal.Count - 400);
            if (Notified != null) Notified(e);
        }

        public void MarkChanged() { if (StateChanged != null) StateChanged(); }
    }

    /// <summary>Generates the initial farm: trees, plots, pumps and irrigation zones.
    /// Positions are in metres and match the 3D world built by WorldBuilder.</summary>
    public static class FarmLayout
    {
        // Block origins (metres). Kept in one place so the 3D world and simulation agree.
        public const float MosambiOriginX = 48f, MosambiOriginZ = -42f, MosambiSpacingX = 6f, MosambiSpacingZ = 6f;
        public const int MosambiCols = 20, MosambiRows = 15;
        public const float PalmOriginX = -10f, PalmOriginZ = 60f, PalmSpacing = 9f, PalmRowSpacing = 7.8f;
        public const int PalmCols = 25, PalmRows = 23;
        public const float LeasedOriginX = -215f, LeasedOriginZ = -200f, PlotSizeX = 63.6f, PlotSizeZ = 63.6f;

        public static void Populate(FarmSimulation sim)
        {
            var st = sim.State;
            var cfg = sim.Config;
            var r = st.rng;

            // ---- Mosambi orchard: 300 trees, 20 x 15 at 6 m x 6 m. Red soil. ----
            int count = 0;
            for (int row = 0; row < MosambiRows && count < cfg.mosambiTreeCount; row++)
                for (int col = 0; col < MosambiCols && count < cfg.mosambiTreeCount; col++)
                {
                    var t = new MosambiTree();
                    t.id = "MOS-" + (char)('A' + row) + (col + 1).ToString("00");
                    t.row = row; t.col = col;
                    t.x = MosambiOriginX + col * MosambiSpacingX + r.Range(-0.25f, 0.25f);
                    t.z = MosambiOriginZ + row * MosambiSpacingZ + r.Range(-0.25f, 0.25f);
                    t.zone = 2;
                    t.ageDays = cfg.mosambiStartAgeYears * 365 + r.Range(-40, 40);
                    t.health = SimMath.Clamp(r.Gaussian(82f, 7f), 55f, 98f);
                    t.moisture = r.Range(0.42f, 0.6f);
                    t.nitrogen = r.Range(45f, 70f); t.phosphorus = r.Range(50f, 70f);
                    t.potassium = r.Range(45f, 70f); t.micro = r.Range(40f, 65f);
                    t.weeds = r.Range(15f, 45f);
                    if (r.Chance(0.06f)) t.psylla = r.Range(10f, 35f);
                    if (r.Chance(0.03f)) t.canker = r.Range(5f, 20f);
                    // Carrying the Mrig bahar crop (flowered late June / early July last year).
                    t.stage = MosambiStage.Developing;
                    t.baharLabel = "Mrig " + (cfg.startYear - 1);
                    t.daysSinceFlowering = r.Range(185, 222);
                    t.flowerIntensity = r.Range(0.6f, 0.95f);
                    t.fruitCount = (int)(MosambiSystem.MaxFruits(t.ageDays) * t.flowerIntensity * r.Range(0.55f, 0.8f) * (t.health / 100f));
                    t.fruitWeightG = SimMath.Lerp(150f, 215f, t.daysSinceFlowering / 220f) * r.Range(0.9f, 1.08f);
                    t.fruitQuality = SimMath.Clamp01(r.Range(0.82f, 1f) - t.canker * 0.01f);
                    if (t.daysSinceFlowering >= MosambiSystem.DaysToMaturity) { t.stage = MosambiStage.Mature; t.stageDays = t.daysSinceFlowering - MosambiSystem.DaysToMaturity; }
                    // A little history from previous seasons.
                    t.history.Add(new HarvestRecord { season = "Ambe " + (cfg.startYear - 2), kg = r.Range(18f, 30f), gradeAShare = r.Range(0.3f, 0.5f), day = -1 });
                    t.history.Add(new HarvestRecord { season = "Ambe " + (cfg.startYear - 1), kg = r.Range(28f, 42f), gradeAShare = r.Range(0.35f, 0.55f), day = -1 });
                    t.lifetimeKg = t.history[0].kg + t.history[1].kg;
                    st.mosambi.Add(t);
                    count++;
                }

            // ---- Oil palm: 9 m triangular spacing, 25 x 23 minus a corner for the borewell = 570 palms. Black soil. ----
            for (int row = 0; row < PalmRows; row++)
                for (int col = 0; col < PalmCols; col++)
                {
                    if (row < 1 && col >= PalmCols - 5) continue; // pump house corner
                    var p = new OilPalm();
                    p.id = "OP-" + (row + 1).ToString("00") + "-" + (col + 1).ToString("00");
                    p.row = row; p.col = col;
                    p.x = PalmOriginX + col * PalmSpacing + (row % 2 == 1 ? PalmSpacing * 0.5f : 0f);
                    p.z = PalmOriginZ + row * PalmRowSpacing;
                    p.zone = col < PalmCols / 2 ? 0 : 1;
                    p.ageDays = cfg.oilPalmStartAgeYears * 365 + r.Range(-30, 30);
                    p.health = SimMath.Clamp(r.Gaussian(80f, 8f), 50f, 97f);
                    p.moisture = r.Range(0.45f, 0.62f);
                    p.weeds = r.Range(20f, 50f);
                    p.daysToNextInflorescence = r.Range(1, 26);
                    p.nextBunchWeightKg = OilPalmSystem.BunchWeightKg(p.ageDays) * r.Range(0.85f, 1.15f);
                    // Young palms already carry 3-6 developing bunches at staggered ages.
                    int bunches = r.Range(3, 7);
                    for (int b = 0; b < bunches; b++) p.bunchAges.Add(r.Range(5, OilPalmSystem.DaysToRipe - 2));
                    if (r.Chance(0.25f)) p.ripeBunchDays.Add(r.Range(0, 6));
                    if (r.Chance(0.05f)) p.beetle = r.Range(5f, 25f);
                    st.palms.Add(p);
                }

            // ---- Leased land: six 1-acre plots (3 x 2) next to the canal. ----
            for (int i = 0; i < 6; i++)
            {
                int cx = i % 3, cz = i / 3;
                var plot = new FieldPlot
                {
                    id = "L" + (i + 1),
                    name = "Leased plot " + (i + 1),
                    x = LeasedOriginX + cx * (PlotSizeX + 2f),
                    z = LeasedOriginZ + cz * (PlotSizeZ + 2f),
                    sizeX = PlotSizeX, sizeZ = PlotSizeZ,
                    acres = cfg.leasedAcres / 6f,
                    nitrogen = r.Range(35f, 55f), weeds = r.Range(30f, 60f), moisture = r.Range(0.3f, 0.45f)
                };
                st.plots.Add(plot);
            }

            // ---- Pumps and zones ----
            foreach (var bw in cfg.borewells) st.pumps.Add(new PumpState { borewellId = bw.id, condition = r.Range(70f, 90f) });
            // Default timers: the palm drip runs 06:00-12:00 and the orchard drip 06:00-08:00.
            st.pumps[0].scheduleEnabled = true; st.pumps[0].scheduleStartHour = 6; st.pumps[0].scheduleEndHour = 12;
            st.pumps[1].scheduleEnabled = true; st.pumps[1].scheduleStartHour = 6; st.pumps[1].scheduleEndHour = 8;
            st.zones.Add(new IrrigationZone { id = "palm_w", name = "Oil palm - west drip", sourceId = "bw_palm", valveOpen = true, enterprise = Enterprise.OilPalm });
            st.zones.Add(new IrrigationZone { id = "palm_e", name = "Oil palm - east drip", sourceId = "bw_palm", valveOpen = true, enterprise = Enterprise.OilPalm });
            st.zones.Add(new IrrigationZone { id = "mosambi", name = "Mosambi drip", sourceId = "bw_mosambi", valveOpen = true, enterprise = Enterprise.Mosambi });
            st.zones.Add(new IrrigationZone { id = "leased", name = "Leased land (open well)", sourceId = "openwell", valveOpen = false, enterprise = Enterprise.LeasedLand });
            st.zones.Add(new IrrigationZone { id = "leased_canal", name = "Leased land (canal main)", sourceId = IrrigationSystem.Canal, valveOpen = true, enterprise = Enterprise.LeasedLand });
        }
    }
}
