using System.Collections.Generic;
using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Visual side of weather &amp; time: sun path, day/night lighting, sky,
    /// fog, clouds, rain particles, lightning and wet ground.</summary>
    public class WeatherManager : MonoBehaviour
    {
        FarmSimulation sim;
        Light sun;
        ParticleSystem rain;
        readonly List<Transform> clouds = new List<Transform>();
        Material cloudMat;
        float wetness, lightning, rainIntensity;
        public bool IsDark { get; private set; }
        public float RainIntensity { get { return rainIntensity; } }

        public void Bind(FarmSimulation s) { sim = s; }

        void Start()
        {
            foreach (var l in FindObjectsOfType<Light>()) if (l.type == LightType.Directional) { sun = l; break; }
            if (sun == null)
            {
                sun = new GameObject("Sun").AddComponent<Light>();
                sun.type = LightType.Directional;
            }
            sun.shadows = LightShadows.Soft;
            sun.shadowStrength = 0.8f;
            RenderSettings.sun = sun;
            RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Trilight;
            RenderSettings.fog = true;
            RenderSettings.fogMode = FogMode.Linear;
            if (RenderSettings.skybox != null) RenderSettings.skybox = new Material(RenderSettings.skybox); // never edit the asset
            BuildRain();
            BuildClouds();
        }

        void BuildRain()
        {
            var go = new GameObject("Rain");
            go.transform.SetParent(transform, false);
            rain = go.AddComponent<ParticleSystem>();
            rain.Stop(true, ParticleSystemStopBehavior.StopEmittingAndClear);
            var main = rain.main;
            main.loop = true;
            main.startLifetime = 1.2f;
            main.startSpeed = 22f;
            main.startSize = 0.05f;
            main.maxParticles = 2500;
            main.simulationSpace = ParticleSystemSimulationSpace.World;
            main.startColor = new Color(0.75f, 0.8f, 0.9f, 0.55f);
            var shape = rain.shape;
            shape.shapeType = ParticleSystemShapeType.Box;
            shape.scale = new Vector3(40f, 40f, 1f);
            go.transform.rotation = Quaternion.Euler(90, 0, 0);
            var emission = rain.emission;
            emission.rateOverTime = 0f;
            var r = go.GetComponent<ParticleSystemRenderer>();
            r.renderMode = ParticleSystemRenderMode.Stretch;
            r.velocityScale = 0.06f;
            r.lengthScale = 1f;
            r.sharedMaterial = MaterialLibrary.Get("raindrop", new Color(0.8f, 0.85f, 0.95f, 0.45f), 0.9f, null, null, true);
            rain.Play();
        }

        void BuildClouds()
        {
            cloudMat = MaterialLibrary.Get("cloud", new Color(1f, 1f, 1f, 0.85f), 0f, null, null, true);
            var rnd = new System.Random(5);
            for (int i = 0; i < 26; i++)
            {
                var c = ProcMesh.Make("Cloud", transform, ProcMesh.Lumpy(rnd.Next(6)), cloudMat,
                    new Vector3(-600f + (float)rnd.NextDouble() * 1400f, 170f + (float)rnd.NextDouble() * 60f, -500f + (float)rnd.NextDouble() * 1100f),
                    new Vector3(90f + (float)rnd.NextDouble() * 80f, 18f + (float)rnd.NextDouble() * 10f, 60f + (float)rnd.NextDouble() * 50f));
                c.GetComponent<Renderer>().shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
                clouds.Add(c.transform);
            }
        }

        void Update()
        {
            if (sim == null || sun == null) return;
            var gm = GameManager.Instance;
            var w = sim.Weather.Today;
            float hour = gm.Clock.SmoothHour;
            float rise, set;
            SimCalendar.SunTimes(SimCalendar.DayOfYear(sim.Day), out rise, out set);
            float dayT = (hour - rise) / (set - rise);            // 0 sunrise .. 1 sunset
            bool day = dayT > 0f && dayT < 1f;
            float elevation = day ? Mathf.Sin(dayT * Mathf.PI) * 72f : -20f;
            float azimuth = Mathf.Lerp(-100f, 100f, Mathf.Clamp01(dayT)) + 180f;
            float cloud = w.cloud;

            // Sun or moon
            float sunUp = Mathf.Clamp01(elevation / 18f);
            if (day) sun.transform.rotation = Quaternion.Euler(Mathf.Max(elevation, 2f), azimuth, 0);
            else sun.transform.rotation = Quaternion.Euler(45f, 160f, 0); // moonlight
            Color warm = new Color(1f, 0.62f, 0.35f), noon = new Color(1f, 0.96f, 0.88f), moon = new Color(0.55f, 0.65f, 0.9f);
            sun.color = day ? Color.Lerp(warm, noon, sunUp) : moon;
            sun.intensity = day ? Mathf.Lerp(0.25f, 1.25f, sunUp) * (1f - cloud * 0.55f) : 0.12f;
            sun.shadowStrength = Mathf.Lerp(0.3f, 0.85f, 1f - cloud);
            IsDark = !day || (dayT < 0.03f || dayT > 0.97f);

            // Ambient & fog
            Color skyDay = Color.Lerp(new Color(0.55f, 0.68f, 0.85f), new Color(0.55f, 0.57f, 0.6f), cloud);
            Color skyNight = new Color(0.05f, 0.07f, 0.13f);
            float dayAmt = day ? Mathf.Clamp01(Mathf.Min(dayT, 1f - dayT) * 12f) : 0f;
            RenderSettings.ambientSkyColor = Color.Lerp(skyNight, skyDay, dayAmt);
            RenderSettings.ambientEquatorColor = Color.Lerp(new Color(0.06f, 0.06f, 0.09f), new Color(0.6f, 0.55f, 0.45f), dayAmt);
            RenderSettings.ambientGroundColor = Color.Lerp(new Color(0.03f, 0.03f, 0.04f), new Color(0.35f, 0.28f, 0.2f), dayAmt);
            Color fogDay = Color.Lerp(new Color(0.78f, 0.8f, 0.82f), new Color(0.6f, 0.62f, 0.65f), cloud);
            if (dayT < 0.08f || dayT > 0.92f) fogDay = Color.Lerp(fogDay, new Color(0.95f, 0.65f, 0.45f), 0.5f);
            RenderSettings.fogColor = Color.Lerp(new Color(0.04f, 0.05f, 0.08f), fogDay, dayAmt);
            float hum = w.humidity / 100f;
            RenderSettings.fogStartDistance = Mathf.Lerp(120f, 20f, rainIntensity) * (hour < 8f ? 0.5f : 1f);
            RenderSettings.fogEndDistance = Mathf.Lerp(Mathf.Lerp(900f, 600f, hum), 180f, rainIntensity);

            // Procedural skybox (default scene skybox) tint
            var sky = RenderSettings.skybox;
            if (sky != null)
            {
                if (sky.HasProperty("_Exposure")) sky.SetFloat("_Exposure", Mathf.Lerp(0.12f, 1.25f, dayAmt) * (1f - cloud * 0.35f));
                if (sky.HasProperty("_SkyTint")) sky.SetColor("_SkyTint", Color.Lerp(new Color(0.5f, 0.5f, 0.5f), new Color(0.62f, 0.62f, 0.62f), cloud));
                if (sky.HasProperty("_AtmosphereThickness")) sky.SetFloat("_AtmosphereThickness", Mathf.Lerp(1f, 1.6f, hum * 0.5f + cloud * 0.5f));
            }
            var cam = gm.Cam != null ? gm.Cam.Cam : null;
            if (cam != null && sky == null) { cam.clearFlags = CameraClearFlags.SolidColor; cam.backgroundColor = RenderSettings.fogColor; }

            // Clouds drift and thicken
            float drift = Time.deltaTime * (2f + w.windKph * 0.15f);
            Color cloudCol = Color.Lerp(new Color(1f, 1f, 1f, 0.75f), new Color(0.45f, 0.47f, 0.5f, 0.95f), Mathf.Clamp01((cloud - 0.4f) * 1.6f));
            cloudCol *= Mathf.Lerp(0.15f, 1f, dayAmt); cloudCol.a = Mathf.Lerp(0.15f, 0.95f, cloud);
            MaterialLibrary.SetColor(cloudMat, cloudCol);
            for (int i = 0; i < clouds.Count; i++)
            {
                var c = clouds[i];
                c.position += new Vector3(drift, 0, drift * 0.3f);
                if (c.position.x > 800f) c.position -= new Vector3(1400f, 0, 0);
                c.gameObject.SetActive(i < Mathf.RoundToInt(4 + cloud * 22f));
            }

            // Rain
            float target = sim.Weather.IsRainingAt(sim.Hour) ? Mathf.Clamp01(sim.Weather.RainThisHour(sim.Hour) / 12f + 0.25f) : 0f;
            rainIntensity = Mathf.MoveTowards(rainIntensity, target, Time.deltaTime * 0.15f);
            var em = rain.emission;
            em.rateOverTime = rainIntensity * 2200f;
            if (cam != null) rain.transform.position = cam.transform.position + Vector3.up * 18f + cam.transform.forward * 8f;
            wetness = Mathf.MoveTowards(wetness, rainIntensity > 0.05f ? 1f : 0f, Time.deltaTime * (rainIntensity > 0.05f ? 0.05f : 0.004f));
            MaterialLibrary.SetWetness(wetness);

            // Lightning during thunderstorms
            if (w.storm && rainIntensity > 0.3f && Random.value < Time.deltaTime * 0.12f) { lightning = 1f; gm.Audio.Thunder(); }
            lightning = Mathf.MoveTowards(lightning, 0f, Time.deltaTime * 5f);
            if (lightning > 0f) { sun.intensity += lightning * 2.5f; sun.color = Color.Lerp(sun.color, new Color(0.8f, 0.85f, 1f), lightning); }

            // House tube lights after dark
            if (gm.World != null) foreach (var l in gm.World.houseLights) l.intensity = IsDark ? 1.4f : 0f;
        }
    }
}
