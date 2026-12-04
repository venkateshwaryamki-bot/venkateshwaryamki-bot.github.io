using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Procedurally synthesised sound (no audio files needed): footsteps, tractor
    /// engine, thunder, rain, birdsong by day, crickets at night, UI clicks and a cash
    /// register chime. Replace clips with recorded audio later without code changes.</summary>
    public class AudioManager : MonoBehaviour
    {
        AudioSource engine, rain, ambience, oneShot, steps;
        AudioClip windClip, stepClip, thudClip, thunderClip, clickClip, cashClip, birdClip, cricketClip;
        float stepTimer, birdTimer;
        const int Rate = 22050;

        void Awake()
        {
            engine = NewSource("Engine", true, 1f);
            rain = NewSource("Rain", true, 0f);
            ambience = NewSource("Ambience", true, 0f);
            oneShot = NewSource("OneShot", false, 0f);
            steps = NewSource("Steps", false, 0f);
            engine.clip = Make("engine", 1f, EngineSample);
            rain.clip = Make("rain", 2f, (t, i) => Noise(i) * 0.5f);
            cricketClip = Make("crickets", 2f, (t, i) => Mathf.Sin(t * 2f * Mathf.PI * 4200f) * (Mathf.Sin(t * 2f * Mathf.PI * 22f) > 0.4f ? 0.25f : 0f) * (Mathf.Repeat(t, 0.5f) < 0.3f ? 1f : 0f));
            windClip = Make("wind", 3f, (t, i) => Smooth(i) * 0.25f);
            ambience.clip = windClip;
            stepClip = Make("step", 0.12f, (t, i) => Noise(i) * Mathf.Exp(-t * 45f) * 0.6f);
            thudClip = Make("thud", 0.5f, (t, i) => (Mathf.Sin(t * 2f * Mathf.PI * 55f) + Noise(i) * 0.4f) * Mathf.Exp(-t * 9f));
            thunderClip = Make("thunder", 3.5f, (t, i) => Smooth(i) * 2.2f * Mathf.Exp(-t * 1.1f) * (1f + Mathf.Sin(t * 7f) * 0.4f));
            clickClip = Make("click", 0.05f, (t, i) => Mathf.Sin(t * 2f * Mathf.PI * 1800f) * Mathf.Exp(-t * 90f) * 0.5f);
            cashClip = Make("cash", 0.6f, (t, i) => (Mathf.Sin(t * 2f * Mathf.PI * 1320f) + Mathf.Sin(t * 2f * Mathf.PI * 1760f) * (t > 0.08f ? 1f : 0f)) * Mathf.Exp(-t * 6f) * 0.3f);
            birdClip = Make("bird", 0.5f, (t, i) => Mathf.Sin(2f * Mathf.PI * (2600f * t + 900f * Mathf.Sin(t * 38f) / 38f)) * Mathf.Exp(-Mathf.Pow((t - 0.2f) * 7f, 2f)) * 0.25f);
            engine.Play(); rain.Play(); ambience.Play();
        }

        AudioSource NewSource(string name, bool loop, float spatial)
        {
            var go = new GameObject(name);
            go.transform.SetParent(transform, false);
            var s = go.AddComponent<AudioSource>();
            s.loop = loop; s.playOnAwake = false; s.spatialBlend = spatial; s.volume = 0f;
            s.rolloffMode = AudioRolloffMode.Linear; s.maxDistance = 60f;
            return s;
        }

        static uint seed = 22222;
        static float Noise(int i) { seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5; return (seed / (float)uint.MaxValue) * 2f - 1f; }
        static float smoothState;
        static float Smooth(int i) { smoothState = smoothState * 0.97f + Noise(i) * 0.03f; return smoothState * 6f; }

        static float EngineSample(float t, int i)
        {
            float f = 32f; // diesel firing frequency at idle, pitch-shifted at runtime
            float s = Mathf.Sin(t * 2f * Mathf.PI * f) * 0.5f + Mathf.Sin(t * 2f * Mathf.PI * f * 2f) * 0.25f + Mathf.Sign(Mathf.Sin(t * 2f * Mathf.PI * f * 0.5f)) * 0.15f;
            return s * 0.6f + Noise(i) * 0.08f;
        }

        static AudioClip Make(string name, float seconds, System.Func<float, int, float> f)
        {
            int n = Mathf.CeilToInt(seconds * Rate);
            var data = new float[n];
            for (int i = 0; i < n; i++) data[i] = Mathf.Clamp(f(i / (float)Rate, i), -1f, 1f);
            // Fade ends so loops don't click.
            int fade = Mathf.Min(n / 10, 400);
            for (int i = 0; i < fade; i++) { float k = i / (float)fade; data[i] *= k; data[n - 1 - i] *= k; }
            var clip = AudioClip.Create(name, n, 1, Rate, false);
            clip.SetData(data, 0);
            return clip;
        }

        float Vol { get { return GameSettings.MasterVolume; } }

        public void Footstep(float speed)
        {
            stepTimer -= Time.deltaTime * speed;
            if (stepTimer > 0f) return;
            stepTimer = 0.75f;
            steps.pitch = Random.Range(0.85f, 1.15f);
            steps.PlayOneShot(stepClip, 0.35f * Vol);
        }

        public void SetEngine(bool running, float throttle, Vector3 pos)
        {
            engine.transform.position = pos;
            float target = running ? (0.35f + throttle * 0.3f) * Vol : 0f;
            engine.volume = Mathf.MoveTowards(engine.volume, target, Time.deltaTime * 0.8f);
            engine.pitch = Mathf.Lerp(engine.pitch, running ? 0.9f + throttle * 0.9f : 0.6f, Time.deltaTime * 2f);
        }

        public void Thud() { oneShot.PlayOneShot(thudClip, 0.9f * Vol); }
        public void Thunder() { oneShot.PlayOneShot(thunderClip, Random.Range(0.5f, 1f) * Vol); }
        public void Click() { oneShot.PlayOneShot(clickClip, 0.5f * Vol); }
        public void Cash() { oneShot.PlayOneShot(cashClip, 0.6f * Vol); }

        void Update()
        {
            var gm = GameManager.Instance;
            if (gm == null || gm.Sim == null) return;
            AudioListener.volume = 1f;
            float r = gm.Weather != null ? gm.Weather.RainIntensity : 0f;
            rain.volume = Mathf.MoveTowards(rain.volume, r * 0.6f * Vol, Time.deltaTime * 0.5f);
            bool dark = gm.Weather != null && gm.Weather.IsDark;
            if (dark && ambience.clip != cricketClip) { ambience.clip = cricketClip; ambience.Play(); }
            else if (!dark && ambience.clip == cricketClip) { ambience.clip = windClip; ambience.Play(); }
            ambience.volume = Mathf.MoveTowards(ambience.volume, (dark ? 0.25f : 0.12f + gm.Sim.Weather.Today.windKph * 0.008f) * Vol * (1f - r * 0.7f), Time.deltaTime * 0.3f);
            if (!dark && r < 0.1f)
            {
                birdTimer -= Time.deltaTime;
                if (birdTimer <= 0f)
                {
                    birdTimer = Random.Range(2f, 9f);
                    oneShot.pitch = Random.Range(0.8f, 1.3f);
                    oneShot.PlayOneShot(birdClip, Random.Range(0.08f, 0.2f) * Vol);
                    oneShot.pitch = 1f;
                }
            }
        }
    }
}
