using System;

namespace Grameen.Simulation
{
    public enum Season { Winter, Summer, Monsoon, PostMonsoon }

    /// <summary>Gregorian calendar maths on top of a single "total minutes since
    /// 1 Jan 2025 00:00" counter. Everything in the sim derives from that number.</summary>
    public static class SimCalendar
    {
        public const int EpochYear = 2025;
        public const int MinutesPerDay = 1440;
        static readonly int[] DaysInMonth = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 };
        public static readonly string[] MonthNames = { "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" };
        public static readonly string[] MonthShort = { "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" };
        public static readonly string[] DayNames = { "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun" };

        public static bool IsLeap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }
        public static int DaysInYear(int y) { return IsLeap(y) ? 366 : 365; }
        public static int MonthLength(int y, int m) { return m == 1 && IsLeap(y) ? 29 : DaysInMonth[m]; }

        public static int DayIndex(long totalMinutes) { return (int)(totalMinutes / MinutesPerDay); }
        public static int MinuteOfDay(long totalMinutes) { return (int)(totalMinutes % MinutesPerDay); }
        public static float HourOfDay(long totalMinutes) { return MinuteOfDay(totalMinutes) / 60f; }

        /// <summary>Converts a day index into year, month (0-11), day (1-31), dayOfYear (0-based).</summary>
        public static void ToDate(int dayIndex, out int year, out int month, out int day, out int dayOfYear)
        {
            year = EpochYear;
            int d = dayIndex;
            while (d >= DaysInYear(year)) { d -= DaysInYear(year); year++; }
            dayOfYear = d;
            month = 0;
            while (d >= MonthLength(year, month)) { d -= MonthLength(year, month); month++; }
            day = d + 1;
        }

        public static int FromDate(int year, int month, int day)
        {
            int idx = 0;
            for (int y = EpochYear; y < year; y++) idx += DaysInYear(y);
            for (int m = 0; m < month; m++) idx += MonthLength(year, m);
            return idx + day - 1;
        }

        public static int Month(int dayIndex) { int y, m, d, doy; ToDate(dayIndex, out y, out m, out d, out doy); return m; }
        public static int Year(int dayIndex) { int y, m, d, doy; ToDate(dayIndex, out y, out m, out d, out doy); return y; }
        public static int DayOfMonth(int dayIndex) { int y, m, d, doy; ToDate(dayIndex, out y, out m, out d, out doy); return d; }
        public static int DayOfYear(int dayIndex) { int y, m, d, doy; ToDate(dayIndex, out y, out m, out d, out doy); return doy; }

        /// <summary>1 Jan 2025 was a Wednesday (index 2 with Monday = 0).</summary>
        public static int Weekday(int dayIndex) { return (dayIndex + 2) % 7; }

        /// <summary>Indian Meteorological Department seasons.</summary>
        public static Season SeasonOf(int month)
        {
            if (month <= 1 || month == 11) return Season.Winter;       // Dec-Feb
            if (month <= 4) return Season.Summer;                        // Mar-May
            if (month <= 8) return Season.Monsoon;                       // Jun-Sep
            return Season.PostMonsoon;                                   // Oct-Nov
        }

        public static string SeasonName(Season s)
        {
            switch (s)
            {
                case Season.Winter: return "Winter";
                case Season.Summer: return "Summer";
                case Season.Monsoon: return "Monsoon";
                default: return "Post-monsoon";
            }
        }

        /// <summary>Agricultural season label used for crop records (Kharif / Rabi / Zaid).</summary>
        public static string CropSeason(int dayIndex)
        {
            int m = Month(dayIndex); int y = Year(dayIndex);
            if (m >= 5 && m <= 9) return "Kharif " + y;
            if (m >= 10) return "Rabi " + y + "-" + ((y + 1) % 100).ToString("00");
            if (m <= 2) return "Rabi " + (y - 1) + "-" + (y % 100).ToString("00");
            return "Zaid " + y;
        }

        public static string FormatDate(int dayIndex)
        {
            int y, m, d, doy; ToDate(dayIndex, out y, out m, out d, out doy);
            return DayNames[Weekday(dayIndex)] + ", " + d + " " + MonthShort[m] + " " + y;
        }

        public static string FormatTime(long totalMinutes)
        {
            int mod = MinuteOfDay(totalMinutes);
            int h = mod / 60, mi = mod % 60;
            string ampm = h < 12 ? "AM" : "PM";
            int h12 = h % 12; if (h12 == 0) h12 = 12;
            return h12 + ":" + mi.ToString("00") + " " + ampm;
        }

        /// <summary>Approximate sunrise/sunset hours at ~16.7°N (Mahabubnagar).</summary>
        public static void SunTimes(int dayOfYear, out float sunrise, out float sunset)
        {
            // Day length varies ~11.2h (Dec) to ~12.9h (Jun) at this latitude.
            double phase = (dayOfYear - 172) / 365.0 * 2.0 * Math.PI; // 0 at June solstice
            float dayLength = 12.05f + 0.85f * (float)Math.Cos(phase);
            float solarNoon = 12.25f + 0.25f * (float)Math.Sin((dayOfYear - 10) / 365.0 * 4.0 * Math.PI) * 0.5f;
            sunrise = solarNoon - dayLength * 0.5f;
            sunset = solarNoon + dayLength * 0.5f;
        }
    }
}
