using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Presentation helpers over the simulation ledger: daily summaries,
    /// cash change animation for the HUD and season/year reports.</summary>
    public class EconomyManager : MonoBehaviour
    {
        FarmSimulation sim;
        double shownCash;
        public double LastDelta { get; private set; }
        public float DeltaTimer { get; private set; }

        public void Bind(FarmSimulation s)
        {
            if (sim != null) sim.DayStarted -= OnDay;
            sim = s;
            sim.DayStarted += OnDay;
            shownCash = s.State.cash;
            DeltaTimer = 0f;
        }

        void OnDay(int day)
        {
            if (GameManager.Instance.Mode != GameMode.Playing) return;
            var r = sim.Economy.Report(day - 1, day - 1);
            if (r.grossRevenue > 0 || r.operatingExpenses > 0)
                sim.Journal("Yesterday: income " + SimMath.Rupees(r.grossRevenue) + ", expenses " + SimMath.Rupees(r.operatingExpenses) + ". Balance " + SimMath.Rupees(sim.State.cash) + ".", 0);
        }

        /// <summary>Animated cash figure for the HUD.</summary>
        public double DisplayCash
        {
            get { return shownCash; }
        }

        void Update()
        {
            if (sim == null) return;
            double cash = sim.State.cash;
            if (System.Math.Abs(cash - shownCash) > 0.5)
            {
                if (DeltaTimer <= 0f) LastDelta = 0;
                double step = (cash - shownCash) * Mathf.Min(1f, Time.unscaledDeltaTime * 6f);
                if (System.Math.Abs(cash - shownCash) < 2) step = cash - shownCash;
                LastDelta += step;
                shownCash += step;
                DeltaTimer = 2.5f;
            }
            else shownCash = cash;
            if (DeltaTimer > 0f) DeltaTimer -= Time.unscaledDeltaTime;
        }

        public FinanceReport ThisYear()
        {
            int y = SimCalendar.Year(sim.Day);
            return sim.Economy.Report(SimCalendar.FromDate(y, 0, 1), sim.Day);
        }

        public FinanceReport AllTime() { return sim.Economy.Report(0, sim.Day); }

        public FinanceReport LastDays(int n) { return sim.Economy.Report(sim.Day - n + 1, sim.Day); }

        /// <summary>Most recent ledger lines, newest first.</summary>
        public List<Transaction> Recent(int n)
        {
            var l = new List<Transaction>();
            var led = sim.State.ledger;
            for (int i = led.Count - 1; i >= 0 && l.Count < n; i--) l.Add(led[i]);
            return l;
        }
    }
}
