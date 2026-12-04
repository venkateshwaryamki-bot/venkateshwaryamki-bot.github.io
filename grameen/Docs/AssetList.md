# GRAMEEN – Asset List

Milestone 1 ships with **no imported assets**. Everything is generated at runtime so the project opens and plays straight away. The table lists what exists now and what should replace it for production. Anchor transforms (`WorldRefs`) and interaction scripts stay the same, so art can be swapped in without touching gameplay.

## 3D models
| Asset | Now (procedural) | Production replacement | Priority |
|---|---|---|---|
| Mosambi tree (4 yr) | Lumpy sphere canopy + cylinder trunk, health-tinted | 3 LODs, 3 variants, wind shader, fruit as instanced mesh | **P0** |
| Mosambi fruit / flowers | Scattered spheres | Instanced fruit mesh, 2 colour states. Flower billboard clusters. | P0 |
| Oil palm (3 yr → 8 yr) | 26-frond crown mesh + striped trunk | 3 growth stages × 3 LODs, frond cards, bunch meshes | **P0** |
| FFB bunch | Lumpy spheres (red/black) | Scanned bunch, ripe and unripe | P1 |
| Farmhouse + interior | Boxes and walls with plaster/brick textures | Telangana RCC house kit: walls, windows, grills, doors, stairs, roof parapet | P0 |
| Furniture | Boxes | Sofa, TV, dining set, cot (charpai), swing (oonjal), bed, stove, wardrobe, desk + PC | P1 |
| Tractor | Box/cylinder rig with steering pivots | 45 HP tractor with animated wheels, steering, lights. Rotavator, trailer, sprayer. | **P0** |
| Characters | Procedural humanoid (lungi, kurta, saree, turban, cap) | Rigged male and female villagers, 6 outfits, walk/run/work/sit/sleep animations | **P0** |
| Pump house, borewell, starter panel | Brick box + panel | Pump room, starter panel with lamps, pipe manifold, drip filter | P1 |
| Canal, gates, open well | Boxes | Lined canal segments, sluice gates, stone well with pulley | P1 |
| Village buildings | Coloured boxes with signs | Market sheds, shops, bank, fuel station, temple, houses | P2 |
| Nature | Lumpy spheres, palmyra, granite tors | Neem, tamarind, banyan, palmyra, babool, grass, granite boulders | P1 |
| Props | Sacks, crates, drums | Fertilizer bags (branded fictional), plastic crates, jute bags, drums, tools | P2 |

## Textures and materials
| Material | Now | Replacement |
|---|---|---|
| Black soil, red soil, murram, grass | Noise textures 128 px | 1K PBR tiles (albedo, normal, roughness), plus a wetness variant |
| Plaster (5 paints), brick, stone, granite, tin roof, wood, bark | Noise, brick and stripe textures | 1K PBR |
| Water | Transparent glossy | Mobile water shader (scrolling normal) |
| Sky | Unity procedural skybox, tinted | Gradient sky + cloud dome (mobile) |

## Audio
| Sound | Now (synthesised) | Replacement |
|---|---|---|
| Footsteps (soil, concrete) | Noise burst | Recorded, 4 surfaces × 6 variants |
| Tractor engine | Harmonic + noise loop, pitch by throttle | Recorded idle/load loops plus start and stop |
| Rain, wind, crickets, birds, thunder | Noise, tones | Recorded ambience beds (day, night, monsoon) |
| UI click, cash | Tones | UI set |
| Music | — | Telugu folk-inspired acoustic loops (morning, evening, festival) |

## UI
| Element | Now | Replacement |
|---|---|---|
| HUD, panels | IMGUI with flat colours | uGUI or UI Toolkit skin, icons for crops, items and weather, Telugu and English fonts (Noto Sans Telugu) |
| Icons | Text labels | 64 px icon set (items, tasks, weather, alerts) |

## Fonts
Unity's default dynamic font (system fallback renders ₹ on Android). For production, bundle **Noto Sans** and **Noto Sans Telugu**.
