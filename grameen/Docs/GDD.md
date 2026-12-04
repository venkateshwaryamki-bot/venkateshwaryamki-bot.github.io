# GRAMEEN – The Farm Life Simulator
### Game Design Document · v0.1 (Milestone 1)
*Build Your Land. Grow Your Legacy.*

---

## 1. Vision

GRAMEEN is a realistic 3D farming and family-life simulator set in rural Telangana. You run a real-feeling family farm near Mahabubnagar: an oil-palm plantation on black soil, a mosambi (sweet lime) orchard on red soil, and leased canal land for seasonal crops. Over the years you grow it into an agricultural business.

The fun comes from the agronomy, the money and the place. Water is scarce. Prices move. Labour is seasonal. Every decision costs money and shows up in the trees, the store room and the ledger.

| | |
|---|---|
| Platform | Android phones and tablets (landscape). The Windows/Mac editor is used for development. |
| Engine | Unity 2022.3 LTS, C#, Built-in render pipeline (URP also supported) |
| Mode | Single player, fully offline |
| Camera | Third person, first person, aerial inspection, tractor chase |
| Audience | Farming-sim and life-sim players. Indian players who know (or want to know) village farming. |
| Pillars | **Authentic** (real agronomy, real Telangana prices and seasons) · **Consequential** (no fake buttons) · **Personal** (your house, your family, your land) |

### The "no placeholder buttons" rule
Every action changes the simulation, and you can see the change in the world and in the numbers:

| Action | Consequence |
|---|---|
| Switch a pump on | The borewell's monthly yield, split across the open valves, enters each tree's root zone every hour. The cistern fills. kWh are logged. The motor wears and can burn out if every valve is closed. |
| Harvest a tree | Its fruit is graded A/B/C, added to the crop store, and crates appear in the store room. The tree enters post-harvest rest. |
| Sell | Your inventory goes down. Cash is credited after commission and transport, and a ledger entry is written. Big lots push the local price down for a while. |
| Hire a worker | A named villager walks onto the farm at 8 AM and works tree by tree. Inputs come out of your store, and wages are charged every evening. |
| Buy machinery | You pay from cash (recorded as an investment), and the machine appears in your implement shed. |
| Buy furniture or paint | It appears in the farmhouse straight away and is saved. |

---

## 2. Setting and farm layout

The farm is fictionalised. The layout is editable, and all coordinates live in `FarmLayout` and the world builders.

```
 north ↑                                  (all units metres)
 ┌──────────────────────── OIL PALM · 10 ac · black soil ─────────────────┐ z 57–238
 │  25 × 23 grid, 9 m triangular spacing, ~570 palms, 3 yrs old            │
 │  borewell + pump house (190, 60), drip west/east valves                  │
 └──────────────────────────────────────────────────────────────────────────┘
   farm road (x = -32) ─┐
                        │   ┌── MOSAMBI · 3 ac · red soil ─┐  z -46–46
   FARMSTEAD (0,0)      │   │ 20 × 15 grid @ 6 m = 300 trees│
   house, courtyard,    │   │ borewell (172,-6), canal link │
   garage, stores       │   └───────────────────────────────┘
 ═══════════ village road (z = -64) ═══════════════════ VILLAGE (x 330–500)
   LEASED LAND · 6 × 1 ac plots  (x -218…-14, z -203…-67)       markets, shops,
   open well (-226,-130) · canal along z = -207                 bank, fuel, adda
```

### Land units
| Block | Area | Soil | Water | Simulated |
|---|---|---|---|---|
| Oil palm | 10 acres | Black cotton soil (holds water, drains slowly) | 1 borewell, 7.5 HP, drip in 2 zones | ~570 palms, each tracked individually |
| Mosambi | 3 acres | Red sandy loam (drains fast) | 1 borewell (5 HP) **or** canal water, drip | 300 trees, each tracked individually |
| Leased land | 6 acres (6 × 1-acre plots) | Alluvial loam | Canal (warabandi) + open well, flood | Per plot: 8×8 tillage grid, crop, water, N, weeds, pests |

---

## 3. Core loop

```
 Morning ─► check weather & alerts ─► set pumps / valves ─► walk or drive to a block
    ▲                                                            │
    │                                                            ▼
 Sleep (autosave) ◄─ cook & eat ◄─ sell / buy in village ◄─ work trees & fields
                                                              (or hire labour)
```

- **Day:** 24 real minutes at 1× (1 real second = 1 game minute). Speeds are ½×, 1×, 2×, 5× and 20×. Time pauses while a management screen is open.
- **Season:** Summer (Mar–May), Monsoon (Jun–Sep), Post-monsoon (Oct–Nov), Winter (Dec–Feb).
- **Years:** trees age, yields climb towards maturity (year 8), and the farm grows through the progression stages.

---

## 4. Systems

### 4.1 Time and weather
- Calendar from 1 Jan 2025. A new game starts on **Monday 5 January 2026 at 06:00**.
- Daily weather comes from Mahabubnagar climate normals: Tmax, Tmin, humidity, rain days, rainfall, wind and cloud. A 7-day forecast is shown.
- Rainfall in mm/month: 5, 5, 10, 16, 32, 95, 145, 155, 140, 95, 25, 5. Reference evapotranspiration (ET₀) in mm/day: 4.0 in Jan, peaking at 8.4 in May.
- Events: heatwaves, thunderstorms (with lightning and thunder), monsoon breaks and droughts.
- Visuals: sun path from real sunrise and sunset times, sky tint, fog, drifting clouds, rain particles, wet ground and lights after dark.

### 4.2 Soil water (per tree, hourly)
`moisture` is the root-zone water as a fraction of field capacity. Each hour it changes by:

- **+** irrigation litres ÷ root-zone capacity
- **+** rain (mm × canopy area × infiltration)
- **−** ET₀ × hourly weight × Kc × canopy area
- **−** drainage above field capacity (fast on red soil, slow on black soil, so black soil waterlogs)

| Moisture | Effect |
|---|---|
| Below 0.3 | Water stress. Growth slows and health falls. |
| Below 0.12 for several days | Leaves wilt, health drops, fruit drops |
| Above 1.05 | Waterlogging. Roots suffer, gummosis and bud-rot risk rise. |

### 4.3 Mosambi (priority system)
Every tree has: age, health, moisture, N/P/K/micronutrients, weeds, psylla, canker, gummosis, fruit count, fruit weight, quality and harvest history.

**Bahar (flowering) management** is the signature mechanic:

1. **Rest.** Inside a bahar window, keep the tree dry (moisture < 0.3) for at least 21 consecutive days.
2. **Release.** Irrigate heavily (moisture > 0.55). The tree flowers. Flower intensity grows with the length of the rest, from (rest − 5)/25 up to the maximum.

   | Bahar | Window |
   |---|---|
   | Ambe | Jan – Feb |
   | Mrig | Jun – Jul |
   | Hasta | mid-Sep – Oct |

3. **Crop stages.** Flowering (20 days) → Fruit set (30 days, heavy drop if stressed) → Developing → Mature (from about day 220) → Over-mature after 40 days in the harvest window.
4. **Harvest.** Fruit is graded **A** (>200 g, high quality), **B** or **C** from fruit weight and quality. Quality is reduced by pests, canker and water stress.

Light showers only partly reset a rest, which is how it works in a real orchard.

### 4.4 Oil palm
- A new leaf (and inflorescence) appears every 14 days.
- The female ratio is 0.5 × (1 − 0.5 × the 90-day water stress). Drought cuts yield 6–10 months later, as in a real plantation.
- A bunch ripens 150 days after anthesis. Bunch weight rises with age (3 kg at 2.5 years, up to 24 kg).
- Harvest within 7 days of ripening for full price (`ffb`). After that the bunch becomes over-ripe (`ffb_low`, lower price). Bunches rot after 20 days and are lost.
- Threats: rhinoceros beetle, bud rot, and potassium-hungry nutrition.

### 4.5 Irrigation
- **Pumps** run from the starter panel (on/off) and/or a daily timer. Each delivers min(pump capacity, borewell yield for the month).

  | Borewell | Yield range (L/min) |
  |---|---|
  | Oil palm | 80 (May) to 210 (Sep) |
  | Mosambi | 50 to 125 |
  | Open well | 20 to 300 |

- **Valves.** Water is shared across the open drip zones on the same source. Running a pump with every valve closed (dead-heading) overheats the motor.
- **Power supply.** Three-phase power is cut at random, more often in summer. Pumps stop until it comes back.
- **Breakdowns.** Motor condition wears with every running hour. A burnt motor costs ₹6,500 to rewind. A borewell can fail (yield halves until it is flushed for ₹15,000 or the monsoon recharges it).
- **Canal.** Water runs continuously Aug–Nov and on alternate weeks Dec–Mar. Open the field gates to flood the leased plots. The mosambi zone can be switched to canal water.

### 4.6 Leased land
- Rent is ₹15,000 per acre per year, paid half-yearly (1 Jun and 1 Dec).
- Plot cycle: **Fallow → Tilled** (drive the tractor with the rotavator lowered until 85% of the 8×8 grid is tilled, or hire tillage for ₹1,800/acre) → **Sow** (needs seed, the right month, and stage unlocks) → **Growing** (water, N, weeds and pests reduce the yield potential) → **Ready** → **Harvest** (combine hire for paddy and maize, a crew for the rest) → **Harvested**.

| Crop | Duration | Yield/acre | Sowing |
|---|---|---|---|
| Paddy (BPT 5204) | 130 d | 2.5 t | Jun–Jul, Nov–Dec |
| Maize | 110 d | 2.6 t | Jun–Jul, Oct–Dec |
| Groundnut | 110 d | 0.9 t | Jun–Jul, Nov–Jan (Rabi) |
| Cotton | 165 d | 850 kg | Jun–Jul |
| Chilli (Stage 2) | 180 d | 1.1 t | Jul–Oct |
| Turmeric (Stage 2) | 270 d | 2.2 t | Jun–Jul |
| Tomato | 100 d | 10 t | Jan–Feb, Jun–Dec |

### 4.7 Labour
- Wage: ₹550 per day (supervisor ₹800). +20% in peak months (Jul, Aug, Nov, Dec). +30% during a labour shortage event.
- Up to 8 workers are available (4 in peak season, 1 in a shortage).
- Tasks: harvest mosambi, harvest FFB, weeding, fertilize, spray. The block is mosambi or oil palm. Contracts run 1, 3, 7 or 15 days.
- Workers keep to an 8 AM – 5 PM day with lunch at 1 PM, and are 40% slower in rain. Each one has their own productivity (0.8–1.2). A supervisor adds +20% to the crew.
- Absenteeism is 5% (25% during a shortage). Wages are paid each evening, and a started day is paid even if you dismiss the worker.

### 4.8 Inventory and market
- Stores: the **input store** (fertilizer, pesticide, seed, diesel) and the **produce store** (crates of mosambi, FFB heaps, grain). Both show their stock visually.
- Buyers:

  | Buyer | Buys | Terms |
  |---|---|---|
  | Fruit Trading Centre | Fruit | 6% commission |
  | Market Yard | Grains and spice | |
  | Oil Palm Collection Centre | FFB | Government-notified price, low volatility |
  | Farm-gate trader | Fruit | Collects at the farm, 15% below market, no transport |

- Price = base × random walk × seasonal factor × (1 − glut) × event multiplier. Hired transport costs ₹0.8/kg unless your own tractor and trailer is parked at the market.
- Base prices: mosambi A ₹42/kg, B ₹30, C ₹16. FFB ₹19.5/kg. Paddy ₹23.7 (MSP). Groundnut ₹72. Cotton ₹77. Chilli ₹140. Turmeric ₹130. Tomato ₹12 (very volatile).

### 4.9 Economy and finance
- Start: ₹2,50,000 cash, plus a ₹3,00,000 KCC crop loan at 7% interest (2% penal if overdue). The loan limit is ₹60,000 per owned acre.
- The ledger records every rupee by category (19 categories) and enterprise (Mosambi, Oil palm, Leased land, General, Household).
- Reports cover the last 30 days, the year and all time: gross revenue, operating costs, investments, net income, ROI, profit per enterprise, a 12-month cash-flow chart and the ledger.
- Electricity is free (Telangana agricultural supply). The tariff is in the config if you want to change it.

### 4.10 Random events
Pest outbreaks (psylla, rhinoceros beetle), borewell failure, monsoon breaks and droughts, labour shortages, market shocks (sharp price jumps or crashes), premium-buyer opportunities, power cuts and motor burn-outs. Every event is written to the farm diary and shown as a toast.

### 4.11 Family life and the farmhouse
- **Energy:** drains by the hour and with every action. Restore it by sleeping (until 6 AM, which also autosaves) or napping.
- **Food:** drains by the hour. Cook a meal (uses 1 grocery meal: +55 food, +10 energy) or make chai.
- **Wardrobe:** 4 outfits (work, market day, festival, saree).
- The children's room, swing (oonjal), charpai cot, sofa, dining table and TV (news gives price trends and tomorrow's weather).
- **Home improvement:** buy furniture (sofa ₹28k, TV ₹18.5k, dining ₹22k) or interior paint (5 colours, ₹14k).
- **Farm office:** the computer opens the farm overview, accounts, market, weather and home screens.

### 4.12 Vehicles
- **Tractor (45 HP):** physical driving with throttle, steering, brake and reverse; top speed 30 km/h, or 10 km/h while tilling. It uses diesel per minute (more when tilling), wears with engine hours and takes crash damage.
- **Implements:** rotavator (₹1.12 L) and trailer (₹1.45 L, owned at the start), hitched and unhitched at the implement shed. The boom sprayer (₹68k, Stage 2) makes workers spray three times faster.
- **Refuelling and service:** refuel at the village pump or from the shed drum (diesel cans from the store). Get it serviced at the workshop.

### 4.13 Progression
| Stage | Title | Goals to advance |
|---|---|---|
| 1 | Family farmer | Harvest 8 t of mosambi and 4 t of FFB, earn ₹3 L in sales, harvest one leased crop, keep the orchard healthy for 30 days |
| 2 | Modern agricultural farmer | Earn ₹12 L in sales, own a rotavator and a sprayer, harvest 4 field crops, hire 30 worker-contracts (unlocks chilli, turmeric and the sprayer) |
| 3–5 | Entrepreneur → Estate owner → Business empire | Land expansion, processing, cold storage (Milestones 4–6) |

---

## 5. Controls (mobile first)

| Input | Action |
|---|---|
| Left half of the screen | Floating joystick (push to the edge to run) |
| Drag the right half | Look / orbit the camera. Pan in aerial view. |
| Pinch | Zoom |
| Tap (aerial view) | Inspect a tree |
| Action buttons (bottom right) | Context actions for whatever you face. The first button is the default. |
| FARM / Cam / Map | Management screens / cycle camera / aerial map |
| Tractor | Joystick to steer and throttle, BRAKE (hold), Get out, Lower/Raise rotavator |
| Android back | Close a screen → leave aerial view → open the farm menu |

Keyboard: WASD to move, right-mouse to look, E interact, F tractor, R rotavator, Space brake, C camera, M map, Tab menu, Esc back.

---

## 6. UX and HUD
- **Top left:** date, time, weather and the time-speed buttons.
- **Top right:** animated cash with +/− deltas, energy and food bars, the FARM menu, camera and map.
- **Top centre:** the most important alert (pump failed, orchard dry, ripe bunches waiting…).
- **Minimap**, a toast feed, a progress bar for timed actions, and a target card that shows live status for whatever you face.
- **Management screens** (pause time): Overview, Trees (tap-to-inspect heat maps for health, water and crop), Irrigation, Labour, Inventory, Market, Finance (plus Bank), Machinery, Home, Weather, Goals, Journal, Save/Load and Settings.

---

## 7. Art direction
- Sun-baked Deccan plateau: ochre murram roads, red and black soils, granite tors, palmyra and neem trees, banyan platforms and brightly painted village houses.
- Milestone 1 uses procedural meshes and textures so the prototype runs with no asset purchases. See `AssetList.md` for the replacement plan.
- Target: 60 fps on a mid-range Android phone (Snapdragon 7-series) at medium quality, and 30 fps or more on low.
