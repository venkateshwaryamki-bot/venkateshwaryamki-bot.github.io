# GRAMEEN – Technical Architecture

## 1. Principles

1. **The simulation is the game.** All rules live in a pure C# library (`Grameen.Simulation`, with no `UnityEngine` reference). It is deterministic and can be tested headless.
2. **Unity is a view and controller.** Managers turn simulation state into 3D objects and UI, and turn player input into simulation calls. They hold no rules of their own.
3. **One serializable state.** `GameState` holds everything that is saved. It uses public fields and lists only, so `JsonUtility` can round-trip it. The random generator state is stored inside it.
4. **Data-driven.** Prices, crops, trees, borewells, machinery and economy constants live in `SimConfig`, exposed as a ScriptableObject (`Resources/GrameenConfig.asset`) that designers can edit in the Inspector.
5. **Zero-asset prototype.** Meshes, textures, sounds and UI are generated procedurally, so the project opens and runs with no imports. You can swap in real art later without changing any code paths.
6. **Mobile first.** Static batching, GPU instancing, per-layer cull distances, three quality tiers and IMGUI (no canvas rebuild cost).

## 2. Layers

```mermaid
flowchart TB
  subgraph Sim["Grameen.Simulation (pure C#, unit-tested)"]
    FS[FarmSimulation<br/>clock + event bus]
    WS[WeatherSystem]; IS[IrrigationSystem]; MS[MosambiSystem]; OPS[OilPalmSystem]
    FLD[FieldSystem]; INV[InventorySystem]; ECO[EconomySystem]; MKT[MarketSystem]
    LAB[LabourSystem]; EVT[EventSystem]; PRG[ProgressionSystem]
    GS[(GameState)]; CFG[(SimConfig)]
    FS --> WS & IS & MS & OPS & FLD & INV & ECO & MKT & LAB & EVT & PRG
    WS & IS & MS & OPS & FLD & INV & ECO & MKT & LAB & EVT & PRG --> GS
    CFG -.-> FS
  end
  subgraph Unity["Unity runtime (Grameen namespace)"]
    GM[GameManager<br/>composition root]
    TM[TimeManager]; WM[WeatherManager]; TRM[TreeManager]; CM[CropManager]; IM[IrrigationManager]
    INVM[InventoryManager]; EM[EconomyManager]; MM[MarketManager]; LM[LabourManager]
    BM[BuildingManager]; FM[FarmManager]; SL[SaveLoadManager]; AM[AudioManager]; UI[UIManager]
    PC[PlayerController]; VC[VehicleController]; CC[CameraController]; IR[InputRouter]; INT[Interactor]
    WB[WorldBuilder + Farmhouse/Infrastructure/Village builders]
  end
  GM --> TM & WM & TRM & CM & IM & INVM & EM & MM & LM & BM & FM & SL & AM & UI & PC & VC & CC
  GM --> WB
  TM -- AdvanceMinutes --> FS
  FS -- HourPassed / DayStarted / StateChanged / Notified --> TRM & CM & INVM & EM & UI
  IR --> PC & VC & CC & UI & INT
  INT -- IInteractionTarget actions --> MS & OPS & FLD & IS & MKT
  SL <-- JSON --> GS
```

### 2.1 Simulation core

| Class | Responsibility |
|---|---|
| `FarmSimulation` | Owns `GameState` and `SimConfig`. `AdvanceMinutes(n)` steps minute by minute and fires `OnHour` and `OnDayStart` for every `ISimSystem` in a fixed order. Events: `HourPassed`, `DayStarted`, `StateChanged`, `Notified`. |
| `FarmLayout` | Creates the farm: 300 mosambi trees, the oil-palm triangular grid, 6 plots, pumps, zones and starting stock. |
| `WeatherSystem` | 7-day rolling forecast from climate normals, hourly rain distribution, ET₀, droughts. |
| `IrrigationSystem` | Pumps, borewell yields, power cuts, breakdowns, canal warabandi, delivery to zones and trees. |
| `MosambiSystem` | Per-tree water balance, nutrients, pests, bahar induction, fruit development, grading. |
| `OilPalmSystem` | Leaf and inflorescence clock, sex ratio from 90-day stress, bunch ripening and rot, harvest. |
| `FieldSystem` | Leased plots: tillage grid, sowing rules, growth, yield potential, harvest costs. |
| `InventorySystem` / `EconomySystem` | Stock, purchases, double-entry-style ledger, loans, rent, reports, cash flow. |
| `MarketSystem` / `LabourSystem` | Prices and buyers / hiring, worker movement and work, wages. |
| `EventSystem` / `ProgressionSystem` | Random events / stages and goals. |
| `Agronomy`, `SimCalendar`, `SimMath`, `SimRandom` | Shared formulas, dates, Indian number formatting (₹1,23,456), deterministic RNG. |

**Order of a simulated hour:** weather → irrigation → mosambi → oil palm → fields → inventory → economy → market → labour → events → progression. Water arrives before the trees consume it.

### 2.2 Unity layer

| Script | Role |
|---|---|
| `GameBootstrap` | `[RuntimeInitializeOnLoadMethod]` creates the `GameManager` in any scene, so pressing Play just works. |
| `GameManager` | Singleton composition root. Builds the world once, creates managers, and calls `Bind(sim, mode)` on all of them for a new game, a loaded game or the menu preview. |
| `TimeManager` | Real time → game minutes (speeds ½–20×). Pauses while a modal UI is open or the player is busy. Sleep and nap. |
| `WeatherManager` | Sun and moon, ambient light, fog, skybox, clouds, rain, lightning, wet materials, house lights. |
| `TreeManager` | 870 tree views (canopy by health bucket, fruit, flowers, bunches, basins, weeds), wind sway near the camera, an 8 m spatial hash, tap selection and `TreeTarget` actions. |
| `CropManager` | Plot visuals (64 tillage tiles, crop rows scaled by growth, flood water, sign boards), canal gates, `PlotTarget`, `TillAt` for the rotavator. |
| `IrrigationManager` | Pump panel and valve interactables, status lamps, cistern, canal and well water levels. |
| `InventoryManager` | Store-room interactables and visual stock (sacks, crates, FFB, grain heap). |
| `MarketManager` | Village counters, selling, transport check, machinery purchase. |
| `EconomyManager` | HUD cash animation, daily summary, report helpers. |
| `LabourManager` | Procedural villager NPCs that follow simulated workers. |
| `BuildingManager` | Bed, stove, wardrobe, computer, seats, TV, furniture purchase, wall paint. |
| `FarmManager` | Cached overview and alerts, bulk fertilize and spray, parked implements. |
| `SaveLoadManager` | Autosave slot plus 3 manual slots, atomic writes, headers, periodic autosave. |
| `AudioManager` | Synthesised footsteps, engine, rain, wind, crickets, birds, thunder, clicks, cash. |
| `UIManager` (`UIHud`, `UIPanels`, `UIDialogs`) | IMGUI on a 720 px virtual canvas, scaled to the device: HUD, 14 management screens, inspectors, sell and shop. |
| `InputRouter` | Touch joystick, look-drag, pinch, tap, keyboard and mouse. UI rects swallow touches. |
| `PlayerController` / `CharacterRig` | CharacterController movement, timed actions (`BeginAction`), sitting, vehicle entry. Procedural humanoid. |
| `VehicleController` / `TractorModel` | Rigidbody tractor, implements, fuel and wear, rotavator tilling. |
| `CameraController` | Third person (with collision), first person, aerial, vehicle chase, menu cinematic. |
| `WorldBuilder` and builders | Terrain, soils, roads, nature, farmhouse (interior), pump houses, canal, open well, village. |
| `MaterialLibrary` / `ProcMesh` / `StaticBatch` | Material cache (Standard or URP), procedural textures, meshes, mesh combining per material. |
| `GrameenProjectSetup` (Editor) | One-click project setup, Android player settings, layers, scene, and an APK build menu. |

## 3. Interaction model

```mermaid
sequenceDiagram
  participant Player
  participant Interactor
  participant Target as IInteractionTarget (Interactable / TreeTarget / PlotTarget)
  participant PC as PlayerController
  participant Sim as FarmSimulation
  participant View as Managers / UI
  Player->>Interactor: walks near / faces object
  Interactor->>Target: GetActions(list)
  Interactor-->>View: HUD shows the target card + action buttons
  Player->>Target: taps "Harvest"
  Target->>PC: BeginAction("Harvesting", 3 s, 30 game-min, energy 5, onDone)
  PC->>Sim: AdvanceMinutes(30) on completion
  PC->>Sim: onDone → Mosambi.Harvest(tree)
  Sim->>Sim: Inventory.Add(graded kg), tree → PostHarvest, Journal
  Sim-->>View: StateChanged / Notified → tree view refresh, crates appear, toast
```

## 4. Time flow
```mermaid
flowchart LR
  RT[Real time Δt] -->|× speed × 1 min/s| ACC[accumulator]
  ACC -->|whole minutes| AM[FarmSimulation.AdvanceMinutes]
  AM -->|minute crosses hour| OH[OnHour – water balance, pumps, rain, labour, power]
  AM -->|midnight| OD[OnDayStart – growth, stages, prices, events, rent, interest]
  OD --> DS[DayStarted event → views refresh, daily summary]
```

## 5. Save system
- **Location:** `Application.persistentDataPath/grameen_slot{0..3}.json`. Slot 0 is the autosave. Each slot has a `.meta` header (farm name, date, cash, timestamp).
- **Atomic write:** write to `*.tmp`, delete the old file, then move.
- **When the game saves:** new game, sleeping, every 3 real minutes, app pause or focus loss, quit, and returning to the menu.
- **Format:** `JsonUtility.ToJson(GameState)`, roughly 300–500 KB with all trees. `version` allows migrations.
- **Determinism:** the RNG lives in the state, so loading and continuing reproduces the same future given the same inputs.

## 6. Performance budget (mid-range Android)

| Item | Budget / technique |
|---|---|
| Draw calls | Static world combined per material (`StaticBatch`). Trees share meshes and materials, so GPU instancing applies. |
| Culling | Layer 9 *Detail* (fruit, basins, weeds) culled at 35/60/95 m. Layer 10 *Props* (canopies, crowns, store items) at 90/160/260 m. Spherical culling. Far clip 450/700/1100 m by quality. |
| Shadows | Off on low, hard 45 m on medium, soft 80 m on high. Small detail objects don't cast shadows. |
| Simulation | Hourly steps for 870 trees ≈ 0.1 ms. At 20× speed a frame processes at most a few game minutes, so the cost stays flat. |
| Tree visual refresh | Throttled to every 0.4 s and only when the state changes. Wind sway only near the camera. |
| UI | IMGUI with a cached style set and 1×1 textures. No canvas rebuilds. |
| Memory | Procedural textures are 64–128 px. About 70 MB in total. |

## 7. Extending

| To add… | Do this |
|---|---|
| A crop | Add a `CropSpec` and items in `SimConfig.CreateDefault()` (or in the config asset). Add a colour and height in `CropManager`. |
| A machine | Add a `MachineSpec`, then its model in `FarmManager.Build` (parked) and in `TractorModel` (hitched). |
| An event | Add a branch in `EventSystem.OnDayStart`. |
| A building | Add a builder method, anchors in `WorldRefs`, and interactables in the relevant manager. |
| Real art | Replace `ProcMesh.Make` calls in the builders with prefab instantiation. Keep the anchors. |
| Localisation | All player-facing strings come from simulation messages and the UI files. Wrap them in a `Loc.T()` helper (Milestone 3). |

## 8. Testing
- `Tests/SimHarness` (dotnet 8 console) compiles the simulation sources directly. It runs scenario tests and a 2-year policy run with assertions on yields, health and cash flow.
- The Unity runtime and editor code is compile-checked against Unity reference assemblies (see README).
- In-editor manual test plan: see the README, "Play-testing checklist".
