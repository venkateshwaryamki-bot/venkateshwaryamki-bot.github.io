using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    public enum ItemCategory { Produce, Fertilizer, Pesticide, Seed, Fuel, Household }
    public enum Enterprise { General, Mosambi, OilPalm, LeasedLand, Household }

    /// <summary>Every tradeable/storable item in the game.</summary>
    [Serializable]
    public class ItemDef
    {
        public string id;
        public string name;
        public string unit = "kg";
        public ItemCategory category;
        public float buyPrice;       // shop price per unit (0 = not sold in shops)
        public float basePrice;      // market base price per unit when selling produce
        public float priceVolatility = 0.02f;
        public float packSize = 1f;  // shop pack size (e.g. 45 kg urea bag)
        public string description;
    }

    /// <summary>Perennial tree specification (mosambi, oil palm, mango...).</summary>
    [Serializable]
    public class TreeSpec
    {
        public string id;
        public string name;
        public float cropCoefficient = 0.7f;     // Kc for evapotranspiration
        public float canopyAreaAtMaturity = 20f; // m2
        public float yearsToMaturity = 8f;
        public float rootZoneLitres = 300f;      // water held at field capacity
        public float nitrogenUsePerDay = 0.18f;  // nutrient index points per day
        public float potassiumUsePerDay = 0.15f;
        public float phosphorusUsePerDay = 0.06f;
        public float microUsePerDay = 0.05f;
        public float droughtTolerance = 0.5f;    // 0..1
        public float waterloggingSensitivity = 0.6f;
    }

    /// <summary>Seasonal field crop specification for leased land.</summary>
    [Serializable]
    public class CropSpec
    {
        public string id;
        public string name;
        public string produceItem;
        public string seedItem;
        public float seedPerAcre;        // units of seed item per acre
        public int durationDays;
        public float yieldPerAcreKg;     // attainable yield at 100% health
        public float waterNeedMmPerDay;  // average crop water use
        public float nitrogenNeed = 1f;  // relative N demand
        public int[] sowingMonths;       // 0-11
        public bool unlockedAtStart = true;
        public string notes;
    }

    [Serializable]
    public class BorewellSpec
    {
        public string id;
        public string name;
        public float pumpKw = 5.6f;            // 7.5 HP submersible
        public float pumpCapacityLpm = 200f;
        /// <summary>Sustainable yield (litres/minute) by month Jan..Dec. Drops sharply in summer.</summary>
        public float[] monthlyYieldLpm;
    }

    [Serializable]
    public class EconomyConfig
    {
        public double startingCash = 250000;
        public double startingLoan = 300000;
        public float loanInterestRate = 0.07f;      // Kisan Credit Card, before subvention
        public float leaseRentPerAcrePerYear = 15000f;
        public float electricityTariffPerKwh = 0f;  // Telangana: free agricultural power. Editable.
        public float dailyWage = 550f;
        public float supervisorWage = 800f;
        public float fruitTransportPerKg = 0.8f;
        public float commissionAgentRate = 0.06f;   // fruit market commission
        public float farmGateDiscount = 0.15f;
        public float tillingServicePerAcre = 1800f;
        public float pumpRepairCost = 6500f;
        public float mealCost = 120f;
    }

    [Serializable]
    public class MachineSpec
    {
        public string id;
        public string name;
        public float price;
        public string description;
    }

    /// <summary>All tunable numbers in one data object. In Unity it is wrapped by the
    /// GrameenConfigAsset ScriptableObject so designers can edit it in the Inspector.</summary>
    [Serializable]
    public class SimConfig
    {
        public int startYear = 2026;
        public int startMonth = 0;  // January
        public int startDay = 5;
        public int startHour = 6;

        public float mosambiAcres = 3f;
        public float oilPalmAcres = 10f;
        public float leasedAcres = 6f;
        public int mosambiTreeCount = 300;
        public int mosambiStartAgeYears = 4;
        public int oilPalmStartAgeYears = 3;

        public TreeSpec mosambi;
        public TreeSpec oilPalm;
        public List<CropSpec> crops = new List<CropSpec>();
        public List<ItemDef> items = new List<ItemDef>();
        public List<BorewellSpec> borewells = new List<BorewellSpec>();
        public List<MachineSpec> machines = new List<MachineSpec>();
        public EconomyConfig economy = new EconomyConfig();

        [NonSerialized] Dictionary<string, ItemDef> itemLookup;
        [NonSerialized] Dictionary<string, CropSpec> cropLookup;

        public ItemDef Item(string id)
        {
            if (itemLookup == null)
            {
                itemLookup = new Dictionary<string, ItemDef>();
                foreach (var i in items) itemLookup[i.id] = i;
            }
            ItemDef def;
            return itemLookup.TryGetValue(id, out def) ? def : null;
        }

        public CropSpec Crop(string id)
        {
            if (cropLookup == null)
            {
                cropLookup = new Dictionary<string, CropSpec>();
                foreach (var c in crops) cropLookup[c.id] = c;
            }
            CropSpec spec;
            return cropLookup.TryGetValue(id, out spec) ? spec : null;
        }

        public MachineSpec Machine(string id)
        {
            foreach (var m in machines) if (m.id == id) return m;
            return null;
        }

        public void InvalidateLookups() { itemLookup = null; cropLookup = null; }

        static ItemDef I(string id, string name, ItemCategory cat, string unit, float buy, float sell, float pack, string desc, float vol = 0.02f)
        {
            return new ItemDef { id = id, name = name, category = cat, unit = unit, buyPrice = buy, basePrice = sell, packSize = pack, description = desc, priceVolatility = vol };
        }

        /// <summary>Defaults approximate Telangana 2025-26 prices. All editable.</summary>
        public static SimConfig CreateDefault()
        {
            var c = new SimConfig();
            c.mosambi = new TreeSpec
            {
                id = "mosambi", name = "Mosambi (Sweet Lime)", cropCoefficient = 0.65f, canopyAreaAtMaturity = 16f,
                yearsToMaturity = 8f, rootZoneLitres = 260f, nitrogenUsePerDay = 0.20f, potassiumUsePerDay = 0.14f,
                phosphorusUsePerDay = 0.07f, microUsePerDay = 0.06f, droughtTolerance = 0.45f, waterloggingSensitivity = 0.8f
            };
            c.oilPalm = new TreeSpec
            {
                id = "oilpalm", name = "Oil Palm (Tenera)", cropCoefficient = 0.95f, canopyAreaAtMaturity = 50f,
                yearsToMaturity = 8f, rootZoneLitres = 1500f, nitrogenUsePerDay = 0.16f, potassiumUsePerDay = 0.22f,
                phosphorusUsePerDay = 0.05f, microUsePerDay = 0.04f, droughtTolerance = 0.3f, waterloggingSensitivity = 0.3f
            };

            // Produce
            c.items.Add(I("mosambi_a", "Mosambi Grade A", ItemCategory.Produce, "kg", 0, 42f, 1, "Large (>200 g), blemish-free fruit", 0.035f));
            c.items.Add(I("mosambi_b", "Mosambi Grade B", ItemCategory.Produce, "kg", 0, 30f, 1, "Medium fruit, minor blemishes", 0.035f));
            c.items.Add(I("mosambi_c", "Mosambi Grade C", ItemCategory.Produce, "kg", 0, 16f, 1, "Small or blemished fruit, juice grade", 0.035f));
            c.items.Add(I("ffb", "Oil Palm FFB", ItemCategory.Produce, "kg", 0, 19.5f, 1, "Fresh fruit bunches, harvested ripe", 0.004f));
            c.items.Add(I("ffb_low", "Oil Palm FFB (over-ripe)", ItemCategory.Produce, "kg", 0, 15.5f, 1, "Over-ripe bunches: lower oil extraction", 0.004f));
            c.items.Add(I("paddy", "Paddy", ItemCategory.Produce, "kg", 0, 23.7f, 1, "MSP procurement", 0.01f));
            c.items.Add(I("maize", "Maize", ItemCategory.Produce, "kg", 0, 24f, 1, "Dry cobs/grain", 0.02f));
            c.items.Add(I("groundnut", "Groundnut pods", ItemCategory.Produce, "kg", 0, 72f, 1, "Dry pods", 0.02f));
            c.items.Add(I("cotton", "Cotton (kapas)", ItemCategory.Produce, "kg", 0, 77f, 1, "Seed cotton", 0.015f));
            c.items.Add(I("chilli", "Dry chilli", ItemCategory.Produce, "kg", 0, 140f, 1, "Teja-type dry red chilli", 0.04f));
            c.items.Add(I("turmeric", "Turmeric (dried)", ItemCategory.Produce, "kg", 0, 130f, 1, "Boiled and dried fingers", 0.03f));
            c.items.Add(I("tomato", "Tomato", ItemCategory.Produce, "kg", 0, 12f, 1, "Fresh, highly volatile price", 0.08f));

            // Inputs
            c.items.Add(I("urea", "Urea (46% N)", ItemCategory.Fertilizer, "kg", 266.5f / 45f, 0, 45, "45 kg bag - nitrogen"));
            c.items.Add(I("dap", "DAP (18-46-0)", ItemCategory.Fertilizer, "kg", 1350f / 50f, 0, 50, "50 kg bag - phosphorus + N"));
            c.items.Add(I("mop", "Muriate of Potash (60% K)", ItemCategory.Fertilizer, "kg", 1700f / 50f, 0, 50, "50 kg bag - potassium"));
            c.items.Add(I("micro", "Micronutrient mix (Zn, B, Mg)", ItemCategory.Fertilizer, "kg", 95f, 0, 5, "5 kg pack - zinc/boron/magnesium"));
            c.items.Add(I("fym", "Farmyard manure", ItemCategory.Fertilizer, "kg", 2.5f, 0, 500, "Half tonne cart load - organic matter"));
            c.items.Add(I("insecticide", "Insecticide (Imidacloprid)", ItemCategory.Pesticide, "L", 1100f, 0, 1, "Controls citrus psylla, leaf miner, beetles"));
            c.items.Add(I("fungicide", "Fungicide (Copper oxychloride)", ItemCategory.Pesticide, "kg", 780f, 0, 1, "Controls canker, gummosis, bud rot"));
            c.items.Add(I("herbicide", "Herbicide (Glyphosate)", ItemCategory.Pesticide, "L", 520f, 0, 1, "Weed control in basins and rows"));
            c.items.Add(I("seed_paddy", "Paddy seed (BPT 5204)", ItemCategory.Seed, "kg", 55f, 0, 25, ""));
            c.items.Add(I("seed_maize", "Maize hybrid seed", ItemCategory.Seed, "kg", 380f, 0, 4, ""));
            c.items.Add(I("seed_groundnut", "Groundnut seed (K-6)", ItemCategory.Seed, "kg", 110f, 0, 30, ""));
            c.items.Add(I("seed_cotton", "Bt cotton seed", ItemCategory.Seed, "pkt", 901f, 0, 1, "450 g packet"));
            c.items.Add(I("seed_chilli", "Chilli seedlings", ItemCategory.Seed, "tray", 450f, 0, 1, "Tray of 98 seedlings"));
            c.items.Add(I("seed_turmeric", "Turmeric seed rhizome", ItemCategory.Seed, "kg", 45f, 0, 100, ""));
            c.items.Add(I("seed_tomato", "Tomato seedlings", ItemCategory.Seed, "tray", 380f, 0, 1, "Tray of 98 seedlings"));
            c.items.Add(I("diesel", "Diesel", ItemCategory.Fuel, "L", 97f, 0, 1, "For tractor and machinery"));
            c.items.Add(I("groceries", "Groceries (meals)", ItemCategory.Household, "meal", 120f, 0, 1, "Rice, dal, vegetables, oil"));

            c.crops.Add(new CropSpec { id = "paddy", name = "Paddy", produceItem = "paddy", seedItem = "seed_paddy", seedPerAcre = 25, durationDays = 130, yieldPerAcreKg = 2500, waterNeedMmPerDay = 7.5f, nitrogenNeed = 1.2f, sowingMonths = new[] { 5, 6, 10, 11 }, notes = "Water-hungry. Needs canal water." });
            c.crops.Add(new CropSpec { id = "maize", name = "Maize", produceItem = "maize", seedItem = "seed_maize", seedPerAcre = 8, durationDays = 110, yieldPerAcreKg = 2600, waterNeedMmPerDay = 4.5f, nitrogenNeed = 1.3f, sowingMonths = new[] { 5, 6, 9, 10, 11 }, notes = "Reliable Rabi crop on canal water." });
            c.crops.Add(new CropSpec { id = "groundnut", name = "Groundnut", produceItem = "groundnut", seedItem = "seed_groundnut", seedPerAcre = 60, durationDays = 110, yieldPerAcreKg = 900, waterNeedMmPerDay = 4f, nitrogenNeed = 0.5f, sowingMonths = new[] { 5, 6, 10, 11, 0 }, notes = "Suits red soils. Light irrigation." });
            c.crops.Add(new CropSpec { id = "cotton", name = "Cotton", produceItem = "cotton", seedItem = "seed_cotton", seedPerAcre = 2, durationDays = 165, yieldPerAcreKg = 850, waterNeedMmPerDay = 4.5f, nitrogenNeed = 1.0f, sowingMonths = new[] { 5, 6 }, notes = "Kharif only. Rain-fed with supplemental irrigation." });
            c.crops.Add(new CropSpec { id = "chilli", name = "Chilli", produceItem = "chilli", seedItem = "seed_chilli", seedPerAcre = 80, durationDays = 180, yieldPerAcreKg = 1100, waterNeedMmPerDay = 4f, nitrogenNeed = 1.1f, sowingMonths = new[] { 6, 7, 8, 9 }, unlockedAtStart = false, notes = "High value, pest prone." });
            c.crops.Add(new CropSpec { id = "turmeric", name = "Turmeric", produceItem = "turmeric", seedItem = "seed_turmeric", seedPerAcre = 800, durationDays = 270, yieldPerAcreKg = 2200, waterNeedMmPerDay = 4.5f, nitrogenNeed = 1.0f, sowingMonths = new[] { 5, 6 }, unlockedAtStart = false, notes = "Long duration, high value." });
            c.crops.Add(new CropSpec { id = "tomato", name = "Tomato", produceItem = "tomato", seedItem = "seed_tomato", seedPerAcre = 60, durationDays = 100, yieldPerAcreKg = 10000, waterNeedMmPerDay = 4f, nitrogenNeed = 1.1f, sowingMonths = new[] { 0, 1, 5, 6, 7, 8, 9, 10, 11 }, notes = "Huge yields, wild price swings." });

            c.borewells.Add(new BorewellSpec
            {
                id = "bw_palm", name = "Oil palm borewell", pumpKw = 5.6f, pumpCapacityLpm = 220f,
                monthlyYieldLpm = new[] { 150f, 135f, 115f, 95f, 80f, 110f, 175f, 200f, 210f, 200f, 185f, 165f }
            });
            c.borewells.Add(new BorewellSpec
            {
                id = "bw_mosambi", name = "Mosambi borewell", pumpKw = 3.7f, pumpCapacityLpm = 130f,
                monthlyYieldLpm = new[] { 95f, 85f, 72f, 60f, 50f, 70f, 110f, 125f, 125f, 120f, 110f, 100f }
            });
            c.borewells.Add(new BorewellSpec
            {
                id = "openwell", name = "Open well (leased land)", pumpKw = 3.7f, pumpCapacityLpm = 300f,
                monthlyYieldLpm = new[] { 120f, 90f, 60f, 35f, 20f, 60f, 220f, 280f, 300f, 260f, 200f, 160f }
            });

            c.machines.Add(new MachineSpec { id = "tractor", name = "Kisan 45 HP tractor", price = 720000, description = "Workhorse of the farm. Pulls implements and the trailer." });
            c.machines.Add(new MachineSpec { id = "trailer", name = "Tipping trailer (3 t)", price = 145000, description = "Haul produce to the market without hiring transport." });
            c.machines.Add(new MachineSpec { id = "rotavator", name = "Rotavator (6 ft)", price = 112000, description = "Prepares seedbeds on leased land. Hitch it to the tractor." });
            c.machines.Add(new MachineSpec { id = "sprayer", name = "Tractor boom sprayer", price = 68000, description = "Workers spray 3x faster." });
            return c;
        }
    }
}
