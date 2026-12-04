using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Farmhouse life and home improvement: sleeping, cooking, changing clothes,
    /// sitting on the swing or cot, the farm-office computer, and buying furniture and
    /// wall paint (which appear in the house immediately and are saved).</summary>
    public class BuildingManager : MonoBehaviour
    {
        public struct FurnitureItem { public string id, name; public double price; public string desc; }
        public static readonly FurnitureItem[] Catalog =
        {
            new FurnitureItem { id = "sofa", name = "Teak sofa set", price = 28000, desc = "Seats the family in the hall." },
            new FurnitureItem { id = "tv", name = "32\" LED TV", price = 18500, desc = "Watch the weather and market news." },
            new FurnitureItem { id = "dining", name = "Dining table (6 seats)", price = 22000, desc = "Family meals together." },
        };
        public static readonly string[] PaintNames = { "Lime white", "Sky blue", "Mint green", "Turmeric yellow", "Peach" };
        public static readonly Color[] PaintColors =
        {
            new Color(0.93f, 0.92f, 0.88f), new Color(0.68f, 0.82f, 0.92f), new Color(0.72f, 0.88f, 0.75f), new Color(0.97f, 0.86f, 0.5f), new Color(0.98f, 0.8f, 0.7f)
        };
        public const double PaintCost = 14000;

        FarmSimulation sim;
        bool built;

        public void Bind(FarmSimulation s)
        {
            sim = s;
            if (!built) Build();
            ApplyHome();
        }

        void Build()
        {
            built = true;
            var w = GameManager.Instance.World;
            Add(w.bed, "Bed", a =>
            {
                var gm = GameManager.Instance;
                a.Add(new InteractionAction("Sleep until morning", () => gm.Clock.SleepUntilMorning()));
                a.Add(new InteractionAction("Nap (2 h)", () => gm.Clock.Nap()));
                a.Add(new InteractionAction("Save game", () => { gm.SaveLoad.Save(SaveLoadManager.AutoSlot); gm.UI.Toast("Game saved.", 1); }));
            }, () => "Energy " + sim.State.player.energy.ToString("0") + "%");
            Add(w.kidsBed, "Children's room", a => a.Add(new InteractionAction("Tuck in the kids", () => GameManager.Instance.Player.BeginAction("Telling a story", 2f, 20, 0f, () =>
            {
                sim.State.player.energy = Mathf.Min(100f, sim.State.player.energy + 3f);
                GameManager.Instance.UI.Toast("The children are asleep. A quiet moment of joy.", 1);
            }))), () => "Family");
            Add(w.stove, "Kitchen stove", a =>
            {
                float meals = sim.Inventory.Count("groceries");
                a.Add(new InteractionAction("Cook & eat a meal (" + meals.ToString("0") + " left)", Cook, meals >= 1f));
                a.Add(new InteractionAction("Make chai", () => GameManager.Instance.Player.BeginAction("Making chai", 1.5f, 10, 0f, () =>
                {
                    sim.State.player.energy = Mathf.Min(100f, sim.State.player.energy + 5f);
                })));
            }, () => "Satiety " + sim.State.player.satiety.ToString("0") + "% · groceries " + sim.Inventory.Count("groceries").ToString("0") + " meals");
            Add(w.wardrobe, "Wardrobe", a =>
            {
                for (int i = 0; i < CharacterRig.PlayerOutfits.Length; i++)
                {
                    int idx = i;
                    a.Add(new InteractionAction(OutfitName(i), () => { sim.State.player.outfit = idx; GameManager.Instance.Player.SetOutfit(idx); }, sim.State.player.outfit != idx));
                }
            }, () => "Change clothes");
            Add(w.computer, "Farm office computer", a =>
            {
                var gm = GameManager.Instance;
                a.Add(new InteractionAction("Farm overview", () => gm.UI.OpenPanel(UIPanel.Overview)));
                a.Add(new InteractionAction("Finance & ledger", () => gm.UI.OpenPanel(UIPanel.Finance)));
                a.Add(new InteractionAction("Market prices", () => gm.UI.OpenPanel(UIPanel.Market)));
                a.Add(new InteractionAction("Weather forecast", () => gm.UI.OpenPanel(UIPanel.Weather)));
                a.Add(new InteractionAction("Home improvement", () => gm.UI.OpenPanel(UIPanel.Build)));
            }, () => "Records, prices, planning");
            AddSeat(w.officeChair, "Office chair");
            AddSeat(w.swing, "Oonjal (swing)");
            AddSeat(w.cot, "Charpai cot");
            foreach (var sp in w.root.GetComponentsInChildren<SitPoint>(true)) AddSeat(sp.transform, "Seat");
            if (w.tv != null) Add(w.tv, "Television", a => a.Add(new InteractionAction("Watch news", WatchNews)), () => "Kisan channel");
        }

        void Add(Transform t, string title, System.Action<List<InteractionAction>> actions, System.Func<string> sub)
        {
            if (t == null) return;
            t.gameObject.AddComponent<Interactable>().Setup(title, actions, sub, 2.2f);
        }

        void AddSeat(Transform t, string title)
        {
            if (t == null || t.GetComponent<Interactable>() != null) return;
            var seat = t;
            Add(t, title, a => a.Add(new InteractionAction("Sit", () => GameManager.Instance.Player.Sit(seat))), () => "Take a rest");
        }

        static string OutfitName(int i)
        {
            string[] n = { "Work clothes (lungi & shirt)", "Market day (white kurta)", "Festival (silk dhoti)", "Saree" };
            return i < n.Length ? n[i] : "Outfit " + (i + 1);
        }

        void Cook()
        {
            var gm = GameManager.Instance;
            gm.Player.BeginAction("Cooking", 3f, 40, 0f, () =>
            {
                if (!sim.Inventory.Remove("groceries", 1f)) return;
                var ps = sim.State.player;
                ps.satiety = Mathf.Min(100f, ps.satiety + 55f);
                ps.energy = Mathf.Min(100f, ps.energy + 10f);
                gm.UI.Toast("Rice, dal and curry with the family. Satiety " + ps.satiety.ToString("0") + "%.", 1);
            });
        }

        void WatchNews()
        {
            var gm = GameManager.Instance;
            gm.Player.BeginAction("Watching TV", 2.5f, 30, 0f, () =>
            {
                string best = ""; float bestT = -999f;
                foreach (var it in sim.Config.items)
                {
                    if (it.category != ItemCategory.Produce) continue;
                    float t = sim.Market.TrendPercent(it.id);
                    if (t > bestT) { bestT = t; best = it.name; }
                }
                var tomorrow = sim.State.forecast.Count > 1 ? sim.State.forecast[1] : sim.Weather.Today;
                gm.UI.Toast("News: " + best + " prices are " + (bestT >= 0 ? "up " : "down ") + Mathf.Abs(bestT).ToString("0") + "%. Tomorrow: " + tomorrow.condition + ", " + tomorrow.tMax.ToString("0") + "°C.", 0);
            });
        }

        public bool Owns(string id) { return sim.State.furniture.Contains(id); }

        public bool BuyFurniture(string id)
        {
            foreach (var f in Catalog)
            {
                if (f.id != id || Owns(id)) continue;
                if (!sim.Economy.TrySpend(f.price, Categories.Household, Enterprise.Household, "Furniture: " + f.name)) return false;
                sim.State.furniture.Add(id);
                sim.Journal(f.name + " delivered to the farmhouse.", 1);
                ApplyHome();
                GameManager.Instance.Audio.Cash();
                return true;
            }
            return false;
        }

        public bool Paint(int index)
        {
            if (index == sim.State.wallPaint || index < 0 || index >= PaintColors.Length) return false;
            if (!sim.Economy.TrySpend(PaintCost, Categories.Household, Enterprise.Household, "Interior painting: " + PaintNames[index])) return false;
            GameManager.Instance.Player.BeginAction("Painters at work", 3f, 8 * 60, 0f, () =>
            {
                sim.State.wallPaint = index;
                ApplyHome();
                GameManager.Instance.UI.Toast("The house has been painted " + PaintNames[index] + ".", 1);
            });
            return true;
        }

        void ApplyHome()
        {
            var w = GameManager.Instance.World;
            foreach (var kv in w.furnitureSlots) if (kv.Value != null) kv.Value.SetActive(Owns(kv.Key));
            int pi = Mathf.Clamp(sim.State.wallPaint, 0, PaintColors.Length - 1);
            var mat = MaterialLibrary.Plaster(PaintColors[pi]);
            foreach (var r in w.interiorWalls) if (r != null) r.sharedMaterial = mat;
        }
    }
}
