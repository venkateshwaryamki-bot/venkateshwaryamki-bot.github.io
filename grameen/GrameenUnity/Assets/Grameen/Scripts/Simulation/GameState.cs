using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    public enum MosambiStage { Resting, Flowering, FruitSet, Developing, Mature, PostHarvest }
    public enum SoilType { Black, Red, Alluvial }

    [Serializable]
    public class HarvestRecord
    {
        public string season;
        public float kg;
        public float gradeAShare;
        public int day;
    }

    /// <summary>One individually simulated mosambi tree.</summary>
    [Serializable]
    public class MosambiTree
    {
        public string id;
        public int row, col;
        public float x, z;          // layout position in metres (world space on the farm)
        public int zone;            // irrigation zone index
        public int ageDays;
        public float health = 85f;  // 0-100
        public float moisture = 0.5f; // root zone water, fraction of field capacity
        public int restDays;        // consecutive dry days (bahar stress)
        public int dryDamageDays;
        public int wetDays;
        public MosambiStage stage;
        public int stageDays;
        public int daysSinceFlowering;
        public string baharLabel = "";
        public float flowerIntensity;
        public int fruitCount;
        public float fruitWeightG;
        public float fruitQuality = 1f;
        public float nitrogen = 60f, phosphorus = 60f, potassium = 60f, micro = 55f;
        public float weeds = 20f;
        public float psylla;        // citrus psylla infestation 0-100
        public float gummosis;      // phytophthora gummosis 0-100
        public float canker;        // citrus canker 0-100
        public int protectedUntilDay; // spray protection
        public int lastIrrigatedDay = -1;
        public int lastFertilizedDay = -1;
        public float waterReceivedToday; // litres
        public float seasonKg;
        public float lifetimeKg;
        public List<HarvestRecord> history = new List<HarvestRecord>();
    }

    /// <summary>One individually simulated oil palm.</summary>
    [Serializable]
    public class OilPalm
    {
        public string id;
        public int row, col;
        public float x, z;
        public int zone;
        public int ageDays;
        public float health = 85f;
        public float moisture = 0.55f;
        public int dryDamageDays;
        public float stress90 = 0f;       // rolling water stress (drives sex ratio: realistic lag)
        public int daysToNextInflorescence = 10;
        public List<int> bunchAges = new List<int>(); // developing bunches: days since anthesis
        public List<int> ripeBunchDays = new List<int>(); // ripe bunches: days since ripe
        public float nextBunchWeightKg = 6f;
        public float nitrogen = 60f, phosphorus = 60f, potassium = 55f, micro = 55f;
        public float weeds = 25f;
        public float beetle;     // rhinoceros beetle damage 0-100
        public float budRot;     // bud rot disease 0-100
        public int protectedUntilDay;
        public int lastIrrigatedDay = -1;
        public float waterReceivedToday;
        public float yearKg;
        public float lifetimeKg;
        public int bunchesLost;
        public List<HarvestRecord> history = new List<HarvestRecord>();
    }

    public enum PlotStage { Fallow, Tilled, Growing, Ready, Harvested }

    /// <summary>A 1-acre plot on the leased land.</summary>
    [Serializable]
    public class FieldPlot
    {
        public string id;
        public string name;
        public float x, z, sizeX, sizeZ;   // rectangle in metres
        public float acres = 1f;
        public PlotStage stage = PlotStage.Fallow;
        public bool[] tilled = new bool[64]; // 8x8 tillage coverage grid
        public string cropId = "";
        public int sownDay = -1;
        public float growth;                 // 0-1
        public float health = 100f;
        public float moisture = 0.35f;
        public float nitrogen = 45f;
        public float weeds = 40f;
        public float pest;
        public float yieldPotential = 1f;    // accumulates penalties during growth
        public int readyDays;
        public bool canalGateOpen;
        public List<HarvestRecord> history = new List<HarvestRecord>();

        public float TilledFraction()
        {
            int n = 0; for (int i = 0; i < tilled.Length; i++) if (tilled[i]) n++;
            return n / (float)tilled.Length;
        }
    }

    [Serializable]
    public class PumpState
    {
        public string borewellId;
        public bool on;
        public bool broken;
        public float condition = 85f;
        public bool scheduleEnabled;
        public int scheduleStartHour = 6;
        public int scheduleEndHour = 14;
        public float yieldFactor = 1f;     // < 1 after a borewell failure event
        public int yieldRecoveryDay = -1;
        public float litresToday;
        public float kwhToday;
        public float kwhTotal;
        public float runHoursTotal;
    }

    [Serializable]
    public class IrrigationZone
    {
        public string id;
        public string name;
        public string sourceId;   // borewell id or "canal"
        public bool valveOpen;
        public Enterprise enterprise;
    }

    [Serializable]
    public class WeatherDay
    {
        public int day;
        public float tMax, tMin;
        public float humidity;       // %
        public float rainMm;
        public float windKph;
        public float cloud;          // 0-1
        public bool storm;
        public bool heatwave;
        public string condition = "Clear";
    }

    [Serializable]
    public class InventoryEntry
    {
        public string itemId;
        public float qty;
    }

    [Serializable]
    public class Transaction
    {
        public int day;
        public string category;   // "Crop sales", "Labour", "Fertilizers", ...
        public Enterprise enterprise;
        public string memo;
        public double amount;     // + income, - expense
        public bool isInvestment; // equipment purchase (capital)
    }

    [Serializable]
    public class MarketPrice
    {
        public string itemId;
        public float multiplier = 1f;  // random walk around 1
        public float glut;             // temporary depression from player sales
        public float eventMultiplier = 1f;
        public int eventUntilDay = -1;
    }

    public enum WorkerTask { Idle, HarvestMosambi, HarvestPalm, Weeding, Fertilize, Spray, Irrigate }

    [Serializable]
    public class Worker
    {
        public string id;
        public string name;
        public bool supervisor;
        public float productivity = 1f;
        public float wage;
        public WorkerTask task;
        public Enterprise block;        // Mosambi or OilPalm
        public string fertilizerItem = "urea";
        public int contractDaysLeft = 1;
        public bool presentToday;
        public int cursor;              // index of the tree being worked
        public float progress;          // work progress on current tree 0-1
        public float x, z;              // sim-side location for the visual NPC
        public int treesDoneToday;
        public string status = "";
    }

    [Serializable]
    public class JournalEntry
    {
        public int day;
        public int minute;
        public string text;
        public int severity; // 0 info, 1 good, 2 warning, 3 bad
    }

    [Serializable]
    public class VehicleState
    {
        public string id = "tractor";
        public float fuel = 38f;
        public float fuelCapacity = 55f;
        public float condition = 82f;
        public float engineHours = 1840f;
        public float posX = 18f, posY = 0.6f, posZ = -14f, rotY = 90f;
        public string hitched = "";  // implement id
    }

    [Serializable]
    public class PlayerState
    {
        public float posX = 6f, posY = 0.1f, posZ = 4f, rotY = 180f;
        public float energy = 90f;
        public float satiety = 75f;
        public int outfit;
        public bool inVehicle;
    }

    [Serializable]
    public class ProgressStats
    {
        public int stage = 1;
        public float mosambiKgHarvested;
        public float ffbKgHarvested;
        public double totalSales;
        public int fieldCropsHarvested;
        public int healthyStreakDays;
        public int workersHired;
    }

    /// <summary>Root of everything that is saved. Plain fields only so Unity's
    /// JsonUtility (and any other serializer) can persist it.</summary>
    [Serializable]
    public class GameState
    {
        public int version = 1;
        public string farmName = "Yamki Farm";
        public long totalMinutes;
        public int startDay;
        public SimRandom rng = new SimRandom(12345);
        public double cash;
        public double loanOutstanding;
        public int nextLeaseRentDay;
        public int nextLoanDueDay;

        public List<MosambiTree> mosambi = new List<MosambiTree>();
        public List<OilPalm> palms = new List<OilPalm>();
        public List<FieldPlot> plots = new List<FieldPlot>();
        public List<PumpState> pumps = new List<PumpState>();
        public List<IrrigationZone> zones = new List<IrrigationZone>();
        public bool canalFlowing;
        public bool powerOn = true;
        public int powerRestoreMinute = -1;

        public List<WeatherDay> forecast = new List<WeatherDay>(); // [0] = today
        public int droughtDaysLeft;
        public float seasonRainMm;

        public List<InventoryEntry> inventory = new List<InventoryEntry>();
        public List<Transaction> ledger = new List<Transaction>();
        public List<MarketPrice> prices = new List<MarketPrice>();
        public List<Worker> workers = new List<Worker>();
        public int labourShortageUntilDay = -1;
        public List<string> ownedMachines = new List<string>();
        public VehicleState tractor = new VehicleState();
        public PlayerState player = new PlayerState();
        public List<JournalEntry> journal = new List<JournalEntry>();
        public ProgressStats progress = new ProgressStats();
        public List<string> furniture = new List<string>(); // purchased furniture / decor ids
        public int wallPaint;
        public int nextWorkerSerial = 1;

        public int Day { get { return SimCalendar.DayIndex(totalMinutes); } }
    }
}
