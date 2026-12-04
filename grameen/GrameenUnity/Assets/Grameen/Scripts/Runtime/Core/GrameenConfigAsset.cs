using UnityEngine;
using Grameen.Simulation;

namespace Grameen
{
    /// <summary>Designer-editable game data (crops, trees, items, prices, borewells,
    /// machinery, economy). Lives at Resources/GrameenConfig.asset; created by
    /// GRAMEEN &gt; Setup Project. If missing, built-in defaults are used.</summary>
    [CreateAssetMenu(menuName = "GRAMEEN/Game Config", fileName = "GrameenConfig")]
    public class GrameenConfigAsset : ScriptableObject
    {
        public SimConfig config = SimConfig.CreateDefault();

        [ContextMenu("Reset to defaults")]
        void ResetDefaults() { config = SimConfig.CreateDefault(); }

        /// <summary>Returns a private copy so runtime changes never write into the asset.</summary>
        public static SimConfig LoadOrDefault()
        {
            var asset = Resources.Load<GrameenConfigAsset>("GrameenConfig");
            if (asset == null || asset.config == null || asset.config.mosambi == null) return SimConfig.CreateDefault();
            var copy = JsonUtility.FromJson<SimConfig>(JsonUtility.ToJson(asset.config));
            copy.InvalidateLookups();
            return copy;
        }
    }

    /// <summary>Player preferences (not part of the save game).</summary>
    public static class GameSettings
    {
        public static int Quality = 1;          // 0 low, 1 medium, 2 high
        public static float MasterVolume = 0.8f;
        public static float LookSensitivity = 1f;
        public static int TimeSpeed = 1;        // index into TimeManager.Speeds
        public static bool ShowFps;
        public static float UiScale = 1f;

        public static void Load()
        {
            Quality = PlayerPrefs.GetInt("g_quality", SystemInfo.systemMemorySize > 6000 ? 2 : 1);
            MasterVolume = PlayerPrefs.GetFloat("g_volume", 0.8f);
            LookSensitivity = PlayerPrefs.GetFloat("g_look", 1f);
            TimeSpeed = PlayerPrefs.GetInt("g_speed", 1);
            ShowFps = PlayerPrefs.GetInt("g_fps", 0) == 1;
            UiScale = PlayerPrefs.GetFloat("g_uiscale", 1f);
        }

        public static void Save()
        {
            PlayerPrefs.SetInt("g_quality", Quality);
            PlayerPrefs.SetFloat("g_volume", MasterVolume);
            PlayerPrefs.SetFloat("g_look", LookSensitivity);
            PlayerPrefs.SetInt("g_speed", TimeSpeed);
            PlayerPrefs.SetInt("g_fps", ShowFps ? 1 : 0);
            PlayerPrefs.SetFloat("g_uiscale", UiScale);
            PlayerPrefs.Save();
        }

        /// <summary>Configurable graphics quality: shadows, draw distance, detail culling.</summary>
        public static void Apply()
        {
            AudioListener.volume = MasterVolume;
            switch (Quality)
            {
                case 0:
                    QualitySettings.shadows = ShadowQuality.Disable;
                    QualitySettings.shadowDistance = 0f;
                    QualitySettings.antiAliasing = 0;
                    QualitySettings.lodBias = 0.6f;
                    break;
                case 1:
                    QualitySettings.shadows = ShadowQuality.HardOnly;
                    QualitySettings.shadowDistance = 45f;
                    QualitySettings.shadowCascades = 1;
                    QualitySettings.antiAliasing = 0;
                    QualitySettings.lodBias = 1f;
                    break;
                default:
                    QualitySettings.shadows = ShadowQuality.All;
                    QualitySettings.shadowDistance = 80f;
                    QualitySettings.shadowCascades = 2;
                    QualitySettings.antiAliasing = 2;
                    QualitySettings.lodBias = 1.5f;
                    break;
            }
            var cam = Camera.main;
            if (cam != null)
            {
                cam.farClipPlane = Quality == 0 ? 450f : (Quality == 1 ? 700f : 1100f);
                var cull = new float[32];
                cull[Layers.Detail] = Quality == 0 ? 35f : (Quality == 1 ? 60f : 95f);
                cull[Layers.Props] = Quality == 0 ? 90f : (Quality == 1 ? 160f : 260f);
                cam.layerCullDistances = cull;
                cam.layerCullSpherical = true;
            }
        }
    }

    /// <summary>Layer indices used for distance culling (unnamed user layers are fine at runtime).</summary>
    public static class Layers
    {
        public const int Default = 0;
        public const int Detail = 9;   // fruit, flowers, small props: culled early (cheap LOD)
        public const int Props = 10;   // medium props
    }
}
