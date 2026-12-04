using System;
using System.Collections.Generic;

namespace Grameen.Simulation
{
    public static class Categories
    {
        public const string CropSales = "Crop sales";
        public const string FruitSales = "Fruit sales";
        public const string Contracts = "Agricultural contracts";
        public const string Labour = "Labour";
        public const string Fertilizers = "Fertilizers";
        public const string Pesticides = "Pesticides";
        public const string Seeds = "Seeds";
        public const string Fuel = "Fuel";
        public const string Electricity = "Electricity";
        public const string Irrigation = "Irrigation";
        public const string MachineryRental = "Machinery rental";
        public const string Maintenance = "Machinery maintenance";
        public const string Transport = "Transportation";
        public const string LandRent = "Land rent";
        public const string Repairs = "Repairs";
        public const string Household = "Household";
        public const string Interest = "Loan interest";
        public const string Equipment = "Equipment investment";
        public const string Misc = "Miscellaneous";
    }

    /// <summary>Profit &amp; loss summary over a period.</summary>
    public class FinanceReport
    {
        public double grossRevenue;
        public double operatingExpenses;
        public double investments;
        public double NetIncome { get { return grossRevenue - operatingExpenses; } }
        public readonly Dictionary<string, double> byCategory = new Dictionary<string, double>();
        public readonly Dictionary<Enterprise, double> revenueByEnterprise = new Dictionary<Enterprise, double>();
        public readonly Dictionary<Enterprise, double> costByEnterprise = new Dictionary<Enterprise, double>();

        public double EnterpriseProfit(Enterprise e)
        {
            double r, c;
            revenueByEnterprise.TryGetValue(e, out r);
            costByEnterprise.TryGetValue(e, out c);
            return r - c;
        }
        /// <summary>Return on operating cost + investment.</summary>
        public double Roi
        {
            get { double basis = operatingExpenses + investments; return basis > 0 ? NetIncome / basis : 0; }
        }
    }

    /// <summary>Cash, ledger, loans and recurring obligations (lease rent, interest).</summary>
    public class EconomySystem : ISimSystem
    {
        FarmSimulation sim;
        public void Attach(FarmSimulation s) { sim = s; }

        public double Cash { get { return sim.State.cash; } }
        public double Loan { get { return sim.State.loanOutstanding; } }
        public double LoanLimit { get { return (sim.Config.mosambiAcres + sim.Config.oilPalmAcres) * 60000.0; } }

        public bool CanAfford(double amount) { return sim.State.cash >= amount; }

        /// <summary>Records income (positive) or expense (negative) and updates cash.</summary>
        public void Record(double amount, string category, Enterprise enterprise, string memo, bool investment = false)
        {
            var st = sim.State;
            st.cash += amount;
            st.ledger.Add(new Transaction { day = st.Day, amount = Math.Round(amount, 2), category = category, enterprise = enterprise, memo = memo, isInvestment = investment });
            if (st.ledger.Count > 5000) st.ledger.RemoveRange(0, st.ledger.Count - 5000);
            sim.MarkChanged();
        }

        /// <summary>Optional expense: refused if cash is short.</summary>
        public bool TrySpend(double amount, string category, Enterprise enterprise, string memo, bool investment = false)
        {
            if (!CanAfford(amount))
            {
                sim.Journal("Not enough cash for " + memo + " (" + SimMath.Rupees(amount) + "). Sell produce or take a loan at the bank.", 3);
                return false;
            }
            Record(-amount, category, enterprise, memo, investment);
            return true;
        }

        public bool Borrow(double amount)
        {
            if (sim.State.loanOutstanding + amount > LoanLimit)
            {
                sim.Journal("The bank will not lend beyond " + SimMath.Rupees(LoanLimit) + " against your land.", 3);
                return false;
            }
            sim.State.loanOutstanding += amount;
            sim.State.cash += amount;
            sim.State.ledger.Add(new Transaction { day = sim.Day, amount = amount, category = "Loan drawn", enterprise = Enterprise.General, memo = "Crop loan (KCC)" });
            sim.Journal("Loan of " + SimMath.Rupees(amount) + " credited.", 1);
            sim.MarkChanged();
            return true;
        }

        public bool Repay(double amount)
        {
            amount = Math.Min(amount, sim.State.loanOutstanding);
            if (amount <= 0 || !CanAfford(amount)) return false;
            sim.State.loanOutstanding -= amount;
            sim.State.cash -= amount;
            sim.State.ledger.Add(new Transaction { day = sim.Day, amount = -amount, category = "Loan repaid", enterprise = Enterprise.General, memo = "KCC repayment" });
            sim.Journal("Repaid " + SimMath.Rupees(amount) + ". Outstanding loan: " + SimMath.Rupees(sim.State.loanOutstanding), 1);
            sim.MarkChanged();
            return true;
        }

        public FinanceReport Report(int fromDay, int toDay)
        {
            var rep = new FinanceReport();
            foreach (var t in sim.State.ledger)
            {
                if (t.day < fromDay || t.day > toDay) continue;
                if (t.category == "Loan drawn" || t.category == "Loan repaid") continue;
                double cur;
                rep.byCategory.TryGetValue(t.category, out cur);
                rep.byCategory[t.category] = cur + t.amount;
                if (t.amount > 0)
                {
                    rep.grossRevenue += t.amount;
                    rep.revenueByEnterprise.TryGetValue(t.enterprise, out cur);
                    rep.revenueByEnterprise[t.enterprise] = cur + t.amount;
                }
                else if (t.isInvestment) rep.investments += -t.amount;
                else
                {
                    rep.operatingExpenses += -t.amount;
                    rep.costByEnterprise.TryGetValue(t.enterprise, out cur);
                    rep.costByEnterprise[t.enterprise] = cur - t.amount;
                }
            }
            return rep;
        }

        /// <summary>Net cash movement for each of the last n months (oldest first).</summary>
        public List<KeyValuePair<string, double>> MonthlyCashFlow(int months)
        {
            var result = new List<KeyValuePair<string, double>>();
            int y, m, d, doy;
            SimCalendar.ToDate(sim.Day, out y, out m, out d, out doy);
            for (int i = months - 1; i >= 0; i--)
            {
                int mm = m - i, yy = y;
                while (mm < 0) { mm += 12; yy--; }
                if (yy < SimCalendar.EpochYear) continue;
                int from = SimCalendar.FromDate(yy, mm, 1);
                int to = from + SimCalendar.MonthLength(yy, mm) - 1;
                double net = 0;
                foreach (var t in sim.State.ledger) if (t.day >= from && t.day <= to) net += t.amount;
                result.Add(new KeyValuePair<string, double>(SimCalendar.MonthShort[mm], net));
            }
            return result;
        }

        public void OnHour(int hour) { }

        public void OnDayStart()
        {
            var st = sim.State;
            var eco = sim.Config.economy;
            // Interest accrues daily on the outstanding loan.
            if (st.loanOutstanding > 0)
            {
                double rate = eco.loanInterestRate + (st.Day > st.nextLoanDueDay ? 0.02 : 0.0);
                double interest = st.loanOutstanding * rate / 365.0;
                st.loanOutstanding += interest;
                if (SimCalendar.DayOfMonth(st.Day) == 1)
                    sim.Journal("Loan outstanding: " + SimMath.Rupees(st.loanOutstanding) + " (interest accruing at " + (rate * 100).ToString("0.#") + "%).", 0);
            }
            if (st.Day == st.nextLoanDueDay && st.loanOutstanding > 1)
                sim.Journal("Crop loan renewal is due today. Repay at the bank to keep the interest subvention; overdue loans attract penal interest.", 2);

            // Leased land rent: half-yearly, 1 June and 1 December.
            if (st.Day >= st.nextLeaseRentDay)
            {
                double rent = eco.leaseRentPerAcrePerYear * sim.Config.leasedAcres * 0.5;
                Record(-rent, Categories.LandRent, Enterprise.LeasedLand, "Half-yearly rent for " + sim.Config.leasedAcres + " acres leased land");
                sim.Journal("Paid " + SimMath.Rupees(rent) + " lease rent to the landowner.", 0);
                int m = SimCalendar.Month(st.Day);
                int y = SimCalendar.Year(st.Day);
                st.nextLeaseRentDay = m < 11 ? SimCalendar.FromDate(y, 11, 1) : SimCalendar.FromDate(y + 1, 5, 1);
            }
            if (st.cash < 0) sim.Journal("Your account is overdrawn (" + SimMath.Rupees(st.cash) + "). Sell produce or draw a loan.", 3);
        }
    }

    public class InventorySystem : ISimSystem
    {
        FarmSimulation sim;
        public void Attach(FarmSimulation s) { sim = s; }
        public void OnHour(int hour) { }
        public void OnDayStart() { }

        public float Count(string id)
        {
            foreach (var e in sim.State.inventory) if (e.itemId == id) return e.qty;
            return 0f;
        }

        public void Add(string id, float qty)
        {
            if (qty <= 0) return;
            foreach (var e in sim.State.inventory)
                if (e.itemId == id) { e.qty += qty; sim.MarkChanged(); return; }
            sim.State.inventory.Add(new InventoryEntry { itemId = id, qty = qty });
            sim.MarkChanged();
        }

        public bool Remove(string id, float qty)
        {
            foreach (var e in sim.State.inventory)
                if (e.itemId == id)
                {
                    if (e.qty + 0.0001f < qty) return false;
                    e.qty -= qty;
                    if (e.qty < 0.001f) sim.State.inventory.Remove(e);
                    sim.MarkChanged();
                    return true;
                }
            return false;
        }

        public float TotalProduceKg()
        {
            float kg = 0;
            foreach (var e in sim.State.inventory)
            {
                var def = sim.Config.Item(e.itemId);
                if (def != null && def.category == ItemCategory.Produce) kg += e.qty;
            }
            return kg;
        }

        /// <summary>Buys from a shop: deducts cash and adds to the store room.</summary>
        public bool Buy(string itemId, float qty)
        {
            var def = sim.Config.Item(itemId);
            if (def == null || def.buyPrice <= 0 || qty <= 0) return false;
            double cost = def.buyPrice * qty;
            string cat;
            Enterprise ent = Enterprise.General;
            switch (def.category)
            {
                case ItemCategory.Fertilizer: cat = Categories.Fertilizers; break;
                case ItemCategory.Pesticide: cat = Categories.Pesticides; break;
                case ItemCategory.Seed: cat = Categories.Seeds; ent = Enterprise.LeasedLand; break;
                case ItemCategory.Fuel: cat = Categories.Fuel; break;
                case ItemCategory.Household: cat = Categories.Household; ent = Enterprise.Household; break;
                default: cat = Categories.Misc; break;
            }
            if (!sim.Economy.TrySpend(cost, cat, ent, qty.ToString("0.#") + " " + def.unit + " " + def.name)) return false;
            Add(itemId, qty);
            sim.Journal("Bought " + qty.ToString("0.#") + " " + def.unit + " of " + def.name + " for " + SimMath.Rupees(cost) + ".", 0);
            return true;
        }
    }
}
