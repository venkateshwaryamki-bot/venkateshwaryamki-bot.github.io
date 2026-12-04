using System;

namespace Grameen.Simulation
{
    /// <summary>Stochastic daily weather from a Mahabubnagar (semi-arid Telangana) climate
    /// normal. Keeps a 7-day forecast; day [0] is today. Droughts, heatwaves and storms
    /// are generated here and consumed by the crop systems.</summary>
    public class WeatherSystem : ISimSystem
    {
        //                                     Jan   Feb   Mar   Apr   May   Jun   Jul   Aug   Sep   Oct   Nov   Dec
        static readonly float[] TMax = { 30.5f, 33.5f, 37f, 40f, 42f, 36.5f, 31.5f, 30.5f, 31f, 31f, 29.5f, 28.5f };
        static readonly float[] TMin = { 15.5f, 18f, 22f, 25.5f, 28f, 26f, 24f, 23.5f, 23f, 21f, 17.5f, 14.5f };
        static readonly float[] RainMm = { 5f, 5f, 10f, 16f, 32f, 95f, 145f, 155f, 140f, 95f, 25f, 5f };
        static readonly float[] RainDays = { 0.6f, 0.6f, 1.2f, 1.8f, 3.2f, 8f, 12f, 12.5f, 10f, 6f, 2f, 0.6f };
        static readonly float[] Humidity = { 55f, 45f, 38f, 35f, 40f, 63f, 76f, 79f, 76f, 68f, 62f, 58f };
        static readonly float[] Et0 = { 4.0f, 5.0f, 6.3f, 7.4f, 8.4f, 6.5f, 4.6f, 4.3f, 4.4f, 4.2f, 3.8f, 3.6f };

        public const int ForecastDays = 7;
        FarmSimulation sim;

        public void Attach(FarmSimulation s) { sim = s; }

        public WeatherDay Today
        {
            get
            {
                if (sim.State.forecast.Count == 0) FillForecast();
                return sim.State.forecast[0];
            }
        }

        public void FillForecast()
        {
            var st = sim.State;
            while (st.forecast.Count < ForecastDays)
            {
                int day = st.forecast.Count == 0 ? st.Day : st.forecast[st.forecast.Count - 1].day + 1;
                st.forecast.Add(Generate(day));
            }
        }

        WeatherDay Generate(int day)
        {
            var st = sim.State;
            var r = st.rng;
            int m = SimCalendar.Month(day);
            bool drought = st.droughtDaysLeft > 0 && (day - st.Day) < st.droughtDaysLeft;
            var w = new WeatherDay { day = day };

            float rainP = RainDays[m] / SimCalendar.MonthLength(SimCalendar.Year(day), m);
            if (drought) rainP *= 0.2f;
            bool rains = r.Chance(rainP);
            if (rains)
            {
                float mean = RainMm[m] / Math.Max(0.5f, RainDays[m]);
                // exponential distribution
                w.rainMm = (float)(-Math.Log(1.0 - Math.Min(0.995, r.Value())) * mean);
                w.rainMm = SimMath.Clamp(w.rainMm, 0.5f, 160f);
            }

            w.cloud = rains ? r.Range(0.6f, 1f) : SimMath.Clamp01(r.Range(0f, 0.5f) + (SimCalendar.SeasonOf(m) == Season.Monsoon ? 0.35f : 0f));
            float anomaly = r.Gaussian(0f, 1.4f) + (drought ? 1.5f : 0f);
            w.tMax = TMax[m] + anomaly - w.cloud * 3f - (rains ? 2f : 0f);
            w.tMin = TMin[m] + anomaly * 0.5f;
            w.humidity = SimMath.Clamp(Humidity[m] + (rains ? 15f : 0f) - (drought ? 12f : 0f) + r.Gaussian(0, 5f), 15f, 98f);
            w.windKph = SimMath.Clamp(r.Range(4f, 14f) + (SimCalendar.SeasonOf(m) == Season.Monsoon ? 8f : 0f), 2f, 40f);

            bool stormSeason = m >= 4 && m <= 9;
            if (stormSeason && (w.rainMm > 45f || (rains && r.Chance(0.12f))))
            {
                w.storm = true;
                w.windKph = r.Range(40f, 75f);
            }
            if ((m == 3 || m == 4) && !rains && r.Chance(drought ? 0.35f : 0.12f))
            {
                w.heatwave = true;
                w.tMax = Math.Max(w.tMax, r.Range(44f, 46.5f));
            }

            if (w.storm) w.condition = "Thunderstorm";
            else if (w.rainMm > 30f) w.condition = "Heavy rain";
            else if (w.rainMm > 0f) w.condition = "Rain";
            else if (w.heatwave) w.condition = "Heatwave";
            else if (w.cloud > 0.65f) w.condition = "Overcast";
            else if (w.cloud > 0.3f) w.condition = "Partly cloudy";
            else w.condition = "Clear";
            return w;
        }

        /// <summary>Reference evapotranspiration (mm/day) for today.</summary>
        public float Et0Today()
        {
            var w = Today;
            int m = SimCalendar.Month(w.day);
            float tAdj = 1f + (w.tMax - TMax[m]) * 0.035f;
            float cloudAdj = 1f - w.cloud * 0.35f;
            float windAdj = 1f + (w.windKph - 8f) * 0.01f;
            return Math.Max(0.8f, Et0[m] * tAdj * cloudAdj * windAdj);
        }

        /// <summary>Fraction of daily ET occurring during a given hour (bell curve over daylight).</summary>
        public static float HourlyEtWeight(int hour)
        {
            if (hour < 6 || hour > 18) return 0.004f;
            float x = (hour + 0.5f - 12.5f) / 3.4f;
            return (float)Math.Exp(-x * x) * 0.122f;
        }

        /// <summary>Rain in a given hour (rain is concentrated in afternoon/evening convective storms).</summary>
        public float RainThisHour(int hour)
        {
            var w = Today;
            if (w.rainMm <= 0f) return 0f;
            // Rain window 14:00-20:00 for convective, all day for heavy monsoon rain.
            if (w.rainMm > 40f) return w.rainMm / 24f;
            return hour >= 14 && hour < 20 ? w.rainMm / 6f : 0f;
        }

        public bool IsRainingAt(int hour) { return RainThisHour(hour) > 0f; }

        public void OnHour(int hour) { }

        public void OnDayStart()
        {
            var st = sim.State;
            while (st.forecast.Count > 0 && st.forecast[0].day < st.Day) st.forecast.RemoveAt(0);
            FillForecast();
            if (st.droughtDaysLeft > 0) st.droughtDaysLeft--;
            st.seasonRainMm += Today.rainMm;
            int m = SimCalendar.Month(st.Day);
            if (m == 5 && SimCalendar.DayOfMonth(st.Day) == 1) st.seasonRainMm = Today.rainMm; // monsoon season total resets 1 June

            var w = Today;
            if (w.storm) sim.Journal("Thunderstorm warning today: strong winds can knock fruit and fronds.", 2);
            else if (w.heatwave) sim.Journal("Heatwave: " + w.tMax.ToString("0") + "°C. Trees will lose water fast - irrigate early.", 2);
            else if (w.rainMm > 30f) sim.Journal("Heavy rain expected (" + w.rainMm.ToString("0") + " mm). Watch drainage in the orchard.", 2);
        }

        /// <summary>Starts a drought spell; regenerates the forecast so it shows.</summary>
        public void StartDrought(int days)
        {
            var st = sim.State;
            st.droughtDaysLeft = days;
            if (st.forecast.Count > 1) st.forecast.RemoveRange(1, st.forecast.Count - 1);
            FillForecast();
        }

        public static float NormalTMax(int month) { return TMax[month]; }
    }
}
