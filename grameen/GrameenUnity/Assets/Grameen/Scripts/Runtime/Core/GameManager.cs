using System;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    public enum GameMode { MainMenu, Playing }

    /// <summary>Composition root. Creates the managers, builds the world once, and
    /// (re)binds every manager whenever a new game starts or a save is loaded.
    /// It deliberately contains no gameplay rules.</summary>
    public class GameManager : MonoBehaviour
    {
        public static GameManager Instance { get; private set; }

        public SimConfig Config { get; private set; }
        public FarmSimulation Sim { get; private set; }
        public GameMode Mode { get; private set; }
        public WorldRefs World { get; private set; }

        // Managers (each is its own component; see the Managers folder).
        public InputRouter Input { get; private set; }
        public TimeManager Clock { get; private set; }
        public WeatherManager Weather { get; private set; }
        public FarmManager Farm { get; private set; }
        public TreeManager Trees { get; private set; }
        public CropManager Crops { get; private set; }
        public IrrigationManager Irrigation { get; private set; }
        public InventoryManager Inventory { get; private set; }
        public EconomyManager Economy { get; private set; }
        public MarketManager Market { get; private set; }
        public LabourManager Labour { get; private set; }
        public BuildingManager Buildings { get; private set; }
        public SaveLoadManager SaveLoad { get; private set; }
        public AudioManager Audio { get; private set; }
        public UIManager UI { get; private set; }
        public PlayerController Player { get; private set; }
        public CameraController Cam { get; private set; }
        public Interactor Interactor { get; private set; }
        public VehicleController Tractor { get; private set; }

        public event Action GameBound;

        void Awake()
        {
            if (Instance != null && Instance != this) { Destroy(gameObject); return; }
            Instance = this;
            Application.targetFrameRate = 60;
            Screen.sleepTimeout = SleepTimeout.NeverSleep;
            Screen.orientation = ScreenOrientation.AutoRotation;
            Screen.autorotateToPortrait = false;
            Screen.autorotateToPortraitUpsideDown = false;
            Screen.autorotateToLandscapeLeft = true;
            Screen.autorotateToLandscapeRight = true;

            MaterialLibrary.Init();
            Config = GrameenConfigAsset.LoadOrDefault();
            GameSettings.Load();
            GameSettings.Apply();

            Input = Add<InputRouter>("Input");
            Clock = Add<TimeManager>("TimeManager");
            Audio = Add<AudioManager>("AudioManager");
            Weather = Add<WeatherManager>("WeatherManager");

            World = WorldBuilder.Build(transform);

            Farm = Add<FarmManager>("FarmManager");
            Trees = Add<TreeManager>("TreeManager");
            Crops = Add<CropManager>("CropManager");
            Irrigation = Add<IrrigationManager>("IrrigationManager");
            Inventory = Add<InventoryManager>("InventoryManager");
            Economy = Add<EconomyManager>("EconomyManager");
            Market = Add<MarketManager>("MarketManager");
            Labour = Add<LabourManager>("LabourManager");
            Buildings = Add<BuildingManager>("BuildingManager");
            SaveLoad = Add<SaveLoadManager>("SaveLoadManager");

            Player = PlayerController.Create(transform);
            Interactor = Player.gameObject.AddComponent<Interactor>();
            Tractor = VehicleController.CreateTractor(transform);
            Cam = CameraController.Create();
            UI = Add<UIManager>("UI");

            // A preview farm makes the main menu a live fly-over of the world.
            Bind(FarmSimulation.NewGame(Config, 1), GameMode.MainMenu);
        }

        T Add<T>(string name) where T : Component
        {
            var go = new GameObject(name);
            go.transform.SetParent(transform, false);
            return go.AddComponent<T>();
        }

        public void StartNewGame(string farmName = null)
        {
            Config = GrameenConfigAsset.LoadOrDefault();
            var sim = FarmSimulation.NewGame(Config, Environment.TickCount & 0x7fffffff);
            if (!string.IsNullOrEmpty(farmName)) sim.State.farmName = farmName;
            Bind(sim, GameMode.Playing);
            SaveLoad.Save(SaveLoadManager.AutoSlot);
        }

        public void LoadGame(GameState state)
        {
            Config = GrameenConfigAsset.LoadOrDefault();
            Bind(FarmSimulation.Load(Config, state), GameMode.Playing);
        }

        public void ReturnToMenu()
        {
            if (Mode == GameMode.Playing) SaveLoad.Save(SaveLoadManager.AutoSlot);
            Bind(FarmSimulation.NewGame(Config, 1), GameMode.MainMenu);
        }

        void Bind(FarmSimulation sim, GameMode mode)
        {
            if (Sim != null) Sim.Notified -= OnNotified;
            Sim = sim;
            Mode = mode;
            Sim.Notified += OnNotified;

            Clock.Bind(sim);
            Weather.Bind(sim);
            Farm.Bind(sim);
            Trees.Bind(sim);
            Crops.Bind(sim);
            Irrigation.Bind(sim);
            Inventory.Bind(sim);
            Economy.Bind(sim);
            Market.Bind(sim);
            Labour.Bind(sim);
            Buildings.Bind(sim);
            SaveLoad.Bind(sim);
            Player.Bind(sim);
            Tractor.Bind(sim);
            Cam.Bind(Player, Tractor, mode == GameMode.MainMenu);
            UI.Bind(sim, mode);
            if (GameBound != null) GameBound();
        }

        void OnNotified(JournalEntry e) { UI.Toast(e.text, e.severity); }

        void OnApplicationPause(bool paused)
        {
            if (paused && Mode == GameMode.Playing) SaveLoad.Save(SaveLoadManager.AutoSlot);
        }

        void OnApplicationQuit()
        {
            if (Mode == GameMode.Playing) SaveLoad.Save(SaveLoadManager.AutoSlot);
        }

        /// <summary>Runs a gameplay action that takes game time (harvesting, sleeping...).</summary>
        public void AdvanceGameMinutes(int minutes)
        {
            if (Sim != null) Sim.AdvanceMinutes(minutes);
        }
    }
}
