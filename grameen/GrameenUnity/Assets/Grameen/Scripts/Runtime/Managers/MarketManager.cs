using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>The village: markets that buy produce, the input shop, tractor dealership,
    /// workshop, bank, fuel station, kirana store and labour adda. Selling at a village
    /// market needs the produce hauled there — free with your own tractor + trailer
    /// parked nearby, otherwise transport is hired per kg.</summary>
    public class MarketManager : MonoBehaviour
    {
        FarmSimulation sim;
        bool built;

        public void Bind(FarmSimulation s)
        {
            sim = s;
            if (!built) Build();
        }

        void Build()
        {
            built = true;
            var w = GameManager.Instance.World;
            Counter(w.fruitCentre, "Fruit Trading Centre", a => SellActions(BuyerType.FruitMarket, a), () => PriceLine("mosambi_a", BuyerType.FruitMarket) + " · commission " + (sim.Config.economy.commissionAgentRate * 100f).ToString("0") + "%");
            Counter(w.marketYard, "Agricultural Market Yard", a => SellActions(BuyerType.MarketYard, a), () => PriceLine("paddy", BuyerType.MarketYard) + " · " + PriceLine("groundnut", BuyerType.MarketYard));
            Counter(w.oilPalmCentre, "Oil Palm Collection Centre", a => SellActions(BuyerType.OilPalmCentre, a), () => PriceLine("ffb", BuyerType.OilPalmCentre) + " (govt. notified price)");
            Counter(w.fertShop, "Fertilizer & pesticide shop", a =>
            {
                a.Add(new InteractionAction("Buy inputs…", () => GameManager.Instance.UI.OpenShop(ShopKind.Inputs)));
            }, () => "Urea " + SimMath.Rupees(sim.Config.Item("urea").buyPrice) + "/kg · DAP " + SimMath.Rupees(sim.Config.Item("dap").buyPrice) + "/kg");
            Counter(w.dealership, "Kisan Tractors dealership", a =>
            {
                a.Add(new InteractionAction("Browse machinery…", () => GameManager.Instance.UI.OpenPanel(UIPanel.Machinery)));
            }, () => "Owned: " + string.Join(", ", sim.State.ownedMachines.ToArray()));
            Counter(w.workshop, "Sri Sai Repair Works", a =>
            {
                var gm = GameManager.Instance;
                bool tractorHere = TractorNear(w.workshop.position, 25f);
                a.Add(new InteractionAction("Service tractor", () => gm.Tractor.Service(), tractorHere));
                foreach (var p in sim.State.pumps)
                {
                    var pump = p;
                    if (pump.broken) a.Add(new InteractionAction("Rewind motor: " + sim.Irrigation.Spec(pump.borewellId).name, () => sim.Irrigation.Repair(pump.borewellId)));
                }
            }, () => TractorNear(w.workshop.position, 25f) ? "Tractor condition " + sim.State.tractor.condition.ToString("0") + "%" : "Bring the tractor here for a service");
            Counter(w.bank, "Grameena Bank", a => a.Add(new InteractionAction("Loans & account…", () => GameManager.Instance.UI.OpenPanel(UIPanel.Bank))),
                () => "Balance " + SimMath.Rupees(sim.State.cash) + " · Loan " + SimMath.Rupees(sim.State.loanOutstanding));
            Counter(w.fuelPump, "HP fuel station", a =>
            {
                var gm = GameManager.Instance;
                a.Add(new InteractionAction("Fill tractor tank", () => gm.Tractor.BuyFuel(), TractorNear(w.fuelPump.position, 14f) && sim.State.tractor.fuel < sim.State.tractor.fuelCapacity - 0.5f));
                a.Add(new InteractionAction("Buy 20 L diesel can", () => sim.Inventory.Buy("diesel", 20f)));
            }, () => "Diesel " + SimMath.Rupees(sim.Config.Item("diesel").buyPrice) + "/L · Tractor fuel " + sim.State.tractor.fuel.ToString("0") + " L");
            Counter(w.kirana, "Laxmi Kirana Store", a =>
            {
                a.Add(new InteractionAction("Buy groceries (7 meals)", () => sim.Inventory.Buy("groceries", 7f)));
                a.Add(new InteractionAction("Shop…", () => GameManager.Instance.UI.OpenShop(ShopKind.Household)));
            }, () => "Groceries in stock at home: " + sim.Inventory.Count("groceries").ToString("0") + " meals");
            Counter(w.labourAdda, "Labour adda", a => a.Add(new InteractionAction("Hire workers…", () => GameManager.Instance.UI.OpenPanel(UIPanel.Labour))),
                () => sim.Labour.AvailableToday + " labourers available · wage " + SimMath.Rupees(sim.Labour.CurrentWage(false)) + "/day");
        }

        void Counter(Transform anchor, string title, System.Action<List<InteractionAction>> actions, System.Func<string> subtitle)
        {
            if (anchor == null) return;
            anchor.gameObject.AddComponent<Interactable>().Setup(title, actions, subtitle, 4f);
        }

        string PriceLine(string item, BuyerType b)
        {
            var def = sim.Config.Item(item);
            if (def == null) return "";
            float t = sim.Market.TrendPercent(item);
            return def.name + " " + SimMath.Rupees(sim.Market.Price(item, b)) + "/" + def.unit + (t > 1f ? " ▲" : (t < -1f ? " ▼" : ""));
        }

        void SellActions(BuyerType b, List<InteractionAction> a)
        {
            a.Add(new InteractionAction("Sell produce…", () => GameManager.Instance.UI.OpenSell(b)));
            a.Add(new InteractionAction("View prices", () => GameManager.Instance.UI.OpenPanel(UIPanel.Market)));
        }

        public bool TractorNear(Vector3 p, float r)
        {
            var t = GameManager.Instance.Tractor;
            return t != null && (t.transform.position - p).sqrMagnitude < r * r;
        }

        /// <summary>True when the tractor with the trailer is parked at the given market.</summary>
        public bool OwnTransportAt(BuyerType b)
        {
            if (b == BuyerType.FarmGateTrader) return true;
            var w = GameManager.Instance.World;
            Transform at = b == BuyerType.FruitMarket ? w.fruitCentre : (b == BuyerType.OilPalmCentre ? w.oilPalmCentre : w.marketYard);
            return at != null && sim.State.tractor.hitched == "trailer" && TractorNear(at.position, 30f);
        }

        public bool Sell(string itemId, float qty, BuyerType b)
        {
            bool own = OwnTransportAt(b);
            bool ok = sim.Market.Sell(itemId, qty, b, own);
            if (ok) GameManager.Instance.Audio.Cash();
            return ok;
        }

        /// <summary>Machinery purchase: the machine appears at the farm's implement shed.</summary>
        public bool BuyMachine(string id)
        {
            var spec = sim.Config.Machine(id);
            if (spec == null || sim.State.ownedMachines.Contains(id)) return false;
            if (id == "sprayer" && sim.State.progress.stage < 2) { GameManager.Instance.UI.Toast("The boom sprayer unlocks at Stage 2 (Modern agricultural farmer).", 2); return false; }
            if (!sim.Economy.TrySpend(spec.price, Categories.Equipment, Enterprise.General, "Purchased " + spec.name, true)) return false;
            sim.State.ownedMachines.Add(id);
            sim.Journal("Bought the " + spec.name + ". It has been delivered to your implement shed.", 1);
            GameManager.Instance.Audio.Cash();
            sim.MarkChanged();
            return true;
        }
    }

    public enum ShopKind { Inputs, Household }
}
