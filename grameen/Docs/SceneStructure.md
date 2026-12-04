# GRAMEEN – Scene Structure

The game has **one scene**, `Assets/Grameen/Scenes/Grameen.unity`. It contains only a Main Camera, a Directional Light and a `GRAMEEN` GameObject with `GameManager`. At runtime the whole world is generated. If you press Play in an empty scene, `GameBootstrap` creates the `GameManager` itself.

## Runtime hierarchy

```
GRAMEEN (GameManager)
├── Input (InputRouter)
├── TimeManager
├── AudioManager
│   ├── Engine / Rain / Ambience / OneShot / Steps (AudioSources)
├── WeatherManager
│   ├── Rain (ParticleSystem, follows camera)
│   └── Cloud ×26
├── World
│   ├── Ground (terrain mesh 1700×1400 m + MeshCollider)
│   ├── Fields (black soil, red soil, yard, leased border, neighbour farms)
│   ├── Roads (village road z=-64, farm road x=-32, paths, road paint)
│   ├── Farmhouse (walls, rooms, veranda, courtyard + tulsi kota, interior, doors, lights,
│   │              furniture slots sofa/tv/dining, anchors bed/stove/wardrobe/computer…)
│   ├── Garage shed (tractor home 21,0.7,-5 · implement rack · diesel drum)
│   ├── Store building (input store, produce store)
│   ├── Water tank, cattle shed
│   ├── Pump houses (oil palm 190,60 · mosambi 172,-6) + cisterns + panels + valves
│   ├── Drip lines, transformer, power poles and cables
│   ├── Canal (z=-207) + main gate + 6 field gates, open well (-226,-130)
│   ├── Village (x 330–500): fruit centre, market yard, oil-palm centre, fertilizer shop,
│   │            tractor dealership, workshop, bank, fuel station, kirana, labour adda,
│   │            temple, banyan platform, houses
│   └── Nature (neem, tamarind, palmyra, granite tors, fence)
├── FarmManager (parked rotavator / sprayer under the implement rack)
├── TreeManager
│   ├── Trees/MOS-A01…MOS-O20 ×300 (canopy, fruit, flowers, basin, weeds, collider)
│   ├── Trees/OP-01-01… ×~570 (crown, ripe and green bunches, basin, weeds, collider)
│   ├── Trees/Trunks (combined)
│   └── SelectionRing
├── CropManager / Plot_L1…L6 (soil, 64 tillage tiles, crop rows, weeds, flood, board)
├── IrrigationManager, InventoryManager, EconomyManager, MarketManager
├── LabourManager / Worker_<name> (CharacterRig + Interactable)
├── BuildingManager, SaveLoadManager
├── Player (CharacterController, PlayerController, Interactor, CharacterRig)
├── Tractor (Rigidbody, BoxCollider, VehicleController, Interactable, TractorModel)
└── UI (UIManager – IMGUI)
Main Camera (Camera, AudioListener, CameraController)
Directional Light (sun / moon – driven by WeatherManager)
```

## World coordinates (metres, +z = north)

| Area | Bounds / point |
|---|---|
| Farmhouse | x −12…12, z −8…8, floor 0.3 m |
| Yard | x −30…34, z −26…−11 |
| Garage | x 16…28, z −12…2 |
| Stores | x −27…−17 |
| Mosambi orchard | origin (48, −42), 20 cols × 15 rows @ 6 m |
| Oil-palm plantation | origin (−10, 60), 25 cols @ 9 m × 23 rows @ 7.8 m (offset rows) |
| Leased plots | origin (−215, −200), 3×2 plots of 63.6 m with 2 m bunds |
| Canal | z = −207, x −238…2 |
| Village road | z = −64 (x −330…600) |
| Farm road | x = −32 (z −64…245) |
| Village | x 330…500 around the road |
| Player start | (6, 0.1, 4), facing south toward the yard |

## Layers
| # | Name | Use |
|---|---|---|
| 0 | Default | Buildings, terrain, colliders |
| 9 | Detail | Fruit, flowers, basins, weeds, crop rows (culled early) |
| 10 | Props | Canopies, crowns, store items, small props |

`GRAMEEN > Setup Project` names layers 9 and 10. Culling works even if they stay unnamed.
