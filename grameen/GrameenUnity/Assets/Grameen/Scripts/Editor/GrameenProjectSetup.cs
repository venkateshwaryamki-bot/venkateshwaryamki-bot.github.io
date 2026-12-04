using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.Rendering;

namespace Grameen.EditorTools
{
    /// <summary>One-click project configuration: config asset, shader templates, the
    /// game scene, build settings, Android landscape player settings, input handling
    /// and culling layers. Runs automatically the first time the project is opened.</summary>
    [InitializeOnLoad]
    public static class GrameenProjectSetup
    {
        const string Root = "Assets/Grameen";
        const string ResourcesDir = Root + "/Resources";
        const string ScenePath = Root + "/Scenes/Grameen.unity";
        const string ConfigPath = ResourcesDir + "/GrameenConfig.asset";

        static GrameenProjectSetup()
        {
            EditorApplication.delayCall += () =>
            {
                if (!File.Exists(ConfigPath) && !SessionState.GetBool("GrameenSetupRan", false))
                {
                    SessionState.SetBool("GrameenSetupRan", true);
                    Setup(false);
                }
            };
        }

        [MenuItem("GRAMEEN/Setup Project", priority = 1)]
        public static void SetupMenu() { Setup(true); }

        public static void Setup(bool openScene)
        {
            EnsureFolder(Root, "Resources");
            EnsureFolder(Root, "Scenes");

            // 1. Designer-editable configuration asset.
            if (AssetDatabase.LoadAssetAtPath<GrameenConfigAsset>(ConfigPath) == null)
            {
                var cfg = ScriptableObject.CreateInstance<GrameenConfigAsset>();
                AssetDatabase.CreateAsset(cfg, ConfigPath);
            }

            // 2. Material templates (guarantee the lit shader is included in builds).
            bool urp = GraphicsSettings.currentRenderPipeline != null;
            Shader lit = Shader.Find(urp ? "Universal Render Pipeline/Lit" : "Standard");
            CreateTemplate("GrameenOpaque", lit, false, urp);
            CreateTemplate("GrameenTransparent", lit, true, urp);

            // 3. Player settings for Android landscape.
            PlayerSettings.companyName = "Grameen Studio";
            PlayerSettings.productName = "GRAMEEN";
            PlayerSettings.defaultInterfaceOrientation = UIOrientation.AutoRotation;
            PlayerSettings.allowedAutorotateToPortrait = false;
            PlayerSettings.allowedAutorotateToPortraitUpsideDown = false;
            PlayerSettings.allowedAutorotateToLandscapeLeft = true;
            PlayerSettings.allowedAutorotateToLandscapeRight = true;
            PlayerSettings.SetApplicationIdentifier(BuildTargetGroup.Android, "com.grameenstudio.farmlife");
            PlayerSettings.Android.minSdkVersion = AndroidSdkVersions.AndroidApiLevel24;
            PlayerSettings.SetScriptingBackend(BuildTargetGroup.Android, ScriptingImplementation.IL2CPP);
            PlayerSettings.Android.targetArchitectures = AndroidArchitecture.ARM64;
            PlayerSettings.colorSpace = ColorSpace.Linear;
            PlayerSettings.SetMobileMTRendering(BuildTargetGroup.Android, true);
            PlayerSettings.gpuSkinning = true;
            SetLegacyInput();

            // 4. Named layers for distance culling.
            SetLayer(Layers.Detail, "Detail");
            SetLayer(Layers.Props, "Props");

            // 5. Game scene.
            if (!File.Exists(ScenePath))
            {
                var scene = EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects, NewSceneMode.Single);
                var light = Object.FindObjectOfType<Light>();
                if (light != null) { light.shadows = LightShadows.Soft; light.transform.rotation = Quaternion.Euler(50, -30, 0); }
                new GameObject("GRAMEEN").AddComponent<GameManager>();
                RenderSettings.fog = true;
                EditorSceneManager.SaveScene(scene, ScenePath);
            }
            else if (openScene) EditorSceneManager.OpenScene(ScenePath);

            EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(ScenePath, true) };
            AssetDatabase.SaveAssets();
            AssetDatabase.Refresh();
            Debug.Log("GRAMEEN: project configured. Open " + ScenePath + " and press Play. Switch platform to Android in File > Build Settings to build for phones.");
        }

        static void EnsureFolder(string parent, string name)
        {
            if (!AssetDatabase.IsValidFolder(parent + "/" + name)) AssetDatabase.CreateFolder(parent, name);
        }

        static void CreateTemplate(string name, Shader shader, bool transparent, bool urp)
        {
            string path = ResourcesDir + "/" + name + ".mat";
            var m = AssetDatabase.LoadAssetAtPath<Material>(path);
            if (m != null && m.shader == shader) return;
            if (m != null) AssetDatabase.DeleteAsset(path);
            m = new Material(shader);
            m.enableInstancing = true;
            if (transparent)
            {
                if (urp)
                {
                    m.SetFloat("_Surface", 1f);
                    m.SetFloat("_Blend", 0f);
                    m.SetOverrideTag("RenderType", "Transparent");
                    m.SetInt("_SrcBlend", (int)BlendMode.SrcAlpha);
                    m.SetInt("_DstBlend", (int)BlendMode.OneMinusSrcAlpha);
                    m.SetInt("_ZWrite", 0);
                    m.EnableKeyword("_SURFACE_TYPE_TRANSPARENT");
                }
                else
                {
                    m.SetFloat("_Mode", 2f); // Fade
                    m.SetOverrideTag("RenderType", "Transparent");
                    m.SetInt("_SrcBlend", (int)BlendMode.SrcAlpha);
                    m.SetInt("_DstBlend", (int)BlendMode.OneMinusSrcAlpha);
                    m.SetInt("_ZWrite", 0);
                    m.DisableKeyword("_ALPHATEST_ON");
                    m.EnableKeyword("_ALPHABLEND_ON");
                    m.DisableKeyword("_ALPHAPREMULTIPLY_ON");
                }
                m.renderQueue = (int)RenderQueue.Transparent;
            }
            AssetDatabase.CreateAsset(m, path);
        }

        static void SetLegacyInput()
        {
            // activeInputHandler: 0 = Input Manager (old), 1 = Input System, 2 = Both.
            var assets = AssetDatabase.LoadAllAssetsAtPath("ProjectSettings/ProjectSettings.asset");
            if (assets == null || assets.Length == 0) return;
            var so = new SerializedObject(assets[0]);
            var prop = so.FindProperty("activeInputHandler");
            if (prop != null && prop.intValue == 1) { prop.intValue = 2; so.ApplyModifiedProperties(); Debug.Log("GRAMEEN: Active Input Handling set to Both (restart the editor to apply)."); }
        }

        static void SetLayer(int index, string name)
        {
            var assets = AssetDatabase.LoadAllAssetsAtPath("ProjectSettings/TagManager.asset");
            if (assets == null || assets.Length == 0) return;
            var so = new SerializedObject(assets[0]);
            var layers = so.FindProperty("layers");
            if (layers == null || index >= layers.arraySize) return;
            var el = layers.GetArrayElementAtIndex(index);
            if (string.IsNullOrEmpty(el.stringValue)) { el.stringValue = name; so.ApplyModifiedProperties(); }
        }

        [MenuItem("GRAMEEN/Open Game Scene", priority = 2)]
        static void OpenScene()
        {
            if (!File.Exists(ScenePath)) Setup(true);
            else if (EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo()) EditorSceneManager.OpenScene(ScenePath);
        }

        [MenuItem("GRAMEEN/Delete Save Games", priority = 20)]
        static void DeleteSaves()
        {
            int n = 0;
            for (int s = 0; s < SaveLoadManager.SlotCount; s++)
            {
                foreach (var ext in new[] { ".json", ".meta" })
                {
                    string p = Path.Combine(Application.persistentDataPath, "grameen_slot" + s + ext);
                    if (File.Exists(p)) { File.Delete(p); n++; }
                }
            }
            Debug.Log("GRAMEEN: deleted " + n + " save file(s) from " + Application.persistentDataPath);
        }

        [MenuItem("GRAMEEN/Build Android APK", priority = 40)]
        static void BuildAndroid()
        {
            Setup(false);
            Directory.CreateDirectory("Builds");
            var opts = new BuildPlayerOptions
            {
                scenes = new[] { ScenePath },
                locationPathName = "Builds/Grameen.apk",
                target = BuildTarget.Android,
                options = BuildOptions.None
            };
            EditorUserBuildSettings.buildAppBundle = false;
            var report = BuildPipeline.BuildPlayer(opts);
            Debug.Log("GRAMEEN Android build: " + report.summary.result + " → " + Path.GetFullPath(opts.locationPathName) + " (" + (report.summary.totalSize / (1024 * 1024)) + " MB)");
        }
    }
}
