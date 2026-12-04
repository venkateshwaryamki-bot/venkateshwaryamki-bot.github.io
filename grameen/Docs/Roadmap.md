# GRAMEEN – Development Roadmap

| Milestone | Scope | Exit criteria |
|---|---|---|
| **M1 – Playable prototype** *(this delivery)* | Simulation core (weather, irrigation, mosambi, oil palm, leased fields, inventory, market, economy, labour, events, progression). Procedural 3D world (farm, farmhouse interior, pump houses, canal, village). Third-person player, tractor + rotavator, 4 cameras, day/night, rain. Mobile touch controls. IMGUI HUD + 14 management screens. Save/load. Editor setup + Android build menu. | Opens in Unity 2022.3, plays in the editor and on Android. Every action has a consequence. The headless harness passes. |
| M2 – Art pass 1 | Real models for trees, palms, tractor, characters (with animation) and the farmhouse. PBR soils. Recorded audio. Icon set. uGUI/UI Toolkit HUD. | 60 fps on mid-range at medium. First-time-user test passes. |
| M3 – Depth | Tutorial (guided first week). Telugu + English localisation. Spray/fertigation through drip. Soil tests. Insurance (PMFBY) and subsidies. Weather-based advisories. Cattle (milk, FYM). Family members with needs. | Ten-hour retention playtest. |
| M4 – Growth | Buy and lease more land (land market). Construction (farm pond, polyhouse, packhouse, solar pumps). More machinery (power tiller, harvester, pickup). Hired managers and automation. | Stage 3 reachable in 15–20 h. |
| M5 – Business | Processing (oil-palm FFB contract, juice unit, grading line), cold storage, contracts with buyers, FPO membership, export grade. | Stages 4–5 playable. |
| M6 – Live | Cloud save (optional), achievements, seasonal festivals (Sankranti, Bathukamma), photo mode, accessibility, performance hardening, Play Store release. | Store-ready build, crash-free rate above 99.5%. |

## M1 task breakdown (done)
1. Simulation library + headless harness (2-year validation run).
2. Procedural rendering (materials, meshes, batching) and the world builders.
3. Player, input, camera, interaction framework.
4. Tractor and implements, tilling.
5. All managers (time, weather, trees, crops, irrigation, inventory, economy, market, labour, buildings, farm, save, audio).
6. UI: HUD, main menu, management screens, inspectors, sell and shop.
7. Editor tooling: setup, layers, player settings, scene, APK build.
8. Docs: GDD, architecture, scene structure, asset list, roadmap, README.

## Known limitations of M1
- Characters slide rather than playing skeletal animation (the procedural rig only swings its limbs).
- No pathfinding: workers walk in straight lines and pass through trees.
- IMGUI looks functional rather than polished, and emoji and icons are text.
- Balance numbers are first-pass. Tune them in `GrameenConfig.asset`.
