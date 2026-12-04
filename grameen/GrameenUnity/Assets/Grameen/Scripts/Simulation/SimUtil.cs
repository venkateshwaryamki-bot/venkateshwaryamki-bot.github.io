// GRAMEEN - The Farm Life Simulator
// Pure C# simulation utilities. No UnityEngine dependency so the whole
// simulation can be unit-tested headless (see grameen/Tests/SimHarness).
using System;

namespace Grameen.Simulation
{
    /// <summary>Deterministic, serializable xorshift random generator.
    /// Its state lives inside GameState so a loaded save continues identically.</summary>
    [Serializable]
    public class SimRandom
    {
        public uint state = 2463534242u;

        public SimRandom() { }
        public SimRandom(int seed) { Reseed(seed); }

        public void Reseed(int seed)
        {
            state = (uint)seed ^ 0x9E3779B9u;
            if (state == 0) state = 1;
            for (int i = 0; i < 4; i++) NextUInt();
        }

        public uint NextUInt()
        {
            uint x = state;
            x ^= x << 13; x ^= x >> 17; x ^= x << 5;
            state = x;
            return x;
        }

        /// <summary>Uniform float in [0,1).</summary>
        public float Value() { return (NextUInt() >> 8) * (1f / 16777216f); }
        public float Range(float min, float max) { return min + (max - min) * Value(); }
        public int Range(int minInclusive, int maxExclusive)
        {
            if (maxExclusive <= minInclusive) return minInclusive;
            return minInclusive + (int)(NextUInt() % (uint)(maxExclusive - minInclusive));
        }
        public bool Chance(float p) { return Value() < p; }

        /// <summary>Approximately normal (sum of uniforms).</summary>
        public float Gaussian(float mean, float sd)
        {
            float s = Value() + Value() + Value() + Value() - 2f;
            return mean + s * sd * 1.732f;
        }
    }

    public static class SimMath
    {
        public static float Clamp01(float v) { return v < 0f ? 0f : (v > 1f ? 1f : v); }
        public static float Clamp(float v, float a, float b) { return v < a ? a : (v > b ? b : v); }
        public static int Clamp(int v, int a, int b) { return v < a ? a : (v > b ? b : v); }
        public static float Lerp(float a, float b, float t) { return a + (b - a) * Clamp01(t); }
        public static float MoveTowards(float cur, float target, float maxDelta)
        {
            if (Math.Abs(target - cur) <= maxDelta) return target;
            return cur + Math.Sign(target - cur) * maxDelta;
        }
        public static float SmoothStep(float e0, float e1, float x)
        {
            float t = Clamp01((x - e0) / (e1 - e0));
            return t * t * (3f - 2f * t);
        }

        /// <summary>Indian number formatting: 12,34,567</summary>
        public static string Rupees(double amount)
        {
            bool neg = amount < 0;
            long v = (long)Math.Round(Math.Abs(amount));
            string s = v.ToString();
            if (s.Length > 3)
            {
                string last3 = s.Substring(s.Length - 3);
                string rest = s.Substring(0, s.Length - 3);
                var sb = new System.Text.StringBuilder();
                int first = rest.Length % 2;
                if (first > 0) sb.Append(rest.Substring(0, first));
                for (int i = first; i < rest.Length; i += 2)
                {
                    if (sb.Length > 0) sb.Append(',');
                    sb.Append(rest.Substring(i, 2));
                }
                s = sb + "," + last3;
            }
            return (neg ? "-₹" : "₹") + s;
        }

        public static string Kg(float kg)
        {
            if (kg >= 1000f) return (kg / 1000f).ToString("0.00") + " t";
            return kg.ToString("0.#") + " kg";
        }
    }
}
