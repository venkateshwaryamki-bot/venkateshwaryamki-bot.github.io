using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace Grameen
{
    /// <summary>Creates and caches every material in the game. Works with the Built-in
    /// pipeline (Standard shader) and URP (Universal Render Pipeline/Lit). Procedural
    /// textures stand in for photo-scanned assets until real art is dropped in.</summary>
    public static class MaterialLibrary
    {
        static readonly Dictionary<string, Material> cache = new Dictionary<string, Material>();
        static readonly Dictionary<string, Texture2D> textures = new Dictionary<string, Texture2D>();
        static Shader litShader;
        static Material opaqueTemplate, transparentTemplate;
        static bool urp;

        public static bool IsUrp { get { return urp; } }

        public static void Init()
        {
            if (litShader != null) return;
            urp = GraphicsSettings.currentRenderPipeline != null;
            // Templates created by "GRAMEEN > Setup Project" guarantee the shader ships in builds.
            opaqueTemplate = Resources.Load<Material>("GrameenOpaque");
            transparentTemplate = Resources.Load<Material>("GrameenTransparent");
            if (opaqueTemplate != null) litShader = opaqueTemplate.shader;
            if (litShader == null) litShader = Shader.Find(urp ? "Universal Render Pipeline/Lit" : "Standard");
            if (litShader == null) litShader = Shader.Find("Diffuse");
        }

        public static Material Get(string key, Color color, float smoothness = 0.08f, Texture2D tex = null, Vector2? tiling = null, bool transparent = false, float metallic = 0f)
        {
            Material m;
            if (cache.TryGetValue(key, out m) && m != null) return m;
            Init();
            if (transparent && transparentTemplate != null) m = new Material(transparentTemplate);
            else if (!transparent && opaqueTemplate != null) m = new Material(opaqueTemplate);
            else m = new Material(litShader);
            m.name = "G_" + key;
            SetColor(m, color);
            m.SetFloat(urp ? "_Smoothness" : "_Glossiness", smoothness);
            m.SetFloat("_Metallic", metallic);
            if (tex != null)
            {
                m.SetTexture(urp ? "_BaseMap" : "_MainTex", tex);
                if (tiling.HasValue) m.SetTextureScale(urp ? "_BaseMap" : "_MainTex", tiling.Value);
            }
            if (transparent && transparentTemplate == null) MakeTransparent(m);
            m.enableInstancing = true;
            cache[key] = m;
            return m;
        }

        public static void SetColor(Material m, Color c)
        {
            if (urp) m.SetColor("_BaseColor", c);
            m.color = c;
        }

        static void MakeTransparent(Material m)
        {
            if (urp)
            {
                m.SetFloat("_Surface", 1f);
                m.SetFloat("_Blend", 0f);
                m.EnableKeyword("_SURFACE_TYPE_TRANSPARENT");
            }
            else
            {
                m.SetFloat("_Mode", 2f);
                m.EnableKeyword("_ALPHABLEND_ON");
            }
            m.SetInt("_SrcBlend", (int)BlendMode.SrcAlpha);
            m.SetInt("_DstBlend", (int)BlendMode.OneMinusSrcAlpha);
            m.SetInt("_ZWrite", 0);
            m.renderQueue = (int)RenderQueue.Transparent;
        }

        // ------------------------------------------------------------------
        // Procedural textures
        // ------------------------------------------------------------------

        /// <summary>Tileable multi-octave noise texture blended between two colours.</summary>
        public static Texture2D Noise(string key, Color a, Color b, float scale = 8f, int size = 128, float speckle = 0.15f, int seed = 0)
        {
            Texture2D t;
            if (textures.TryGetValue(key, out t)) return t;
            t = new Texture2D(size, size, TextureFormat.RGBA32, true);
            t.name = "T_" + key;
            t.wrapMode = TextureWrapMode.Repeat;
            t.filterMode = FilterMode.Trilinear;
            t.anisoLevel = 2;
            var px = new Color[size * size];
            var rnd = new System.Random(seed + key.GetHashCode());
            float ox = seed * 13.1f, oy = seed * 7.7f;
            for (int y = 0; y < size; y++)
                for (int x = 0; x < size; x++)
                {
                    float u = (float)x / size, v = (float)y / size;
                    float n = TileNoise(u, v, scale, ox, oy) * 0.6f + TileNoise(u, v, scale * 2f, ox + 5, oy + 3) * 0.3f + TileNoise(u, v, scale * 4f, ox + 9, oy + 1) * 0.1f;
                    float s = (float)rnd.NextDouble() * speckle - speckle * 0.5f;
                    Color c = Color.Lerp(a, b, Mathf.Clamp01(n + s));
                    c.a = 1f;
                    px[y * size + x] = c;
                }
            t.SetPixels(px);
            t.Apply(true);
            textures[key] = t;
            return t;
        }

        /// <summary>Periodic Perlin noise so textures tile seamlessly.</summary>
        static float TileNoise(float u, float v, float scale, float ox, float oy)
        {
            float a = Mathf.PerlinNoise(ox + u * scale, oy + v * scale);
            float b = Mathf.PerlinNoise(ox + (u - 1f) * scale, oy + v * scale);
            float c = Mathf.PerlinNoise(ox + u * scale, oy + (v - 1f) * scale);
            float d = Mathf.PerlinNoise(ox + (u - 1f) * scale, oy + (v - 1f) * scale);
            float ab = Mathf.Lerp(a, b, u), cd = Mathf.Lerp(c, d, u);
            return Mathf.Lerp(ab, cd, v);
        }

        /// <summary>Brick / block pattern for walls and compound walls.</summary>
        public static Texture2D Bricks(string key, Color brick, Color mortar, int size = 128)
        {
            Texture2D t;
            if (textures.TryGetValue(key, out t)) return t;
            t = new Texture2D(size, size, TextureFormat.RGBA32, true) { wrapMode = TextureWrapMode.Repeat, name = "T_" + key };
            var rnd = new System.Random(key.GetHashCode());
            int rows = 8, cols = 4;
            for (int y = 0; y < size; y++)
                for (int x = 0; x < size; x++)
                {
                    int row = y * rows / size;
                    int xo = (x + (row % 2 == 0 ? 0 : size / cols / 2)) % size;
                    bool mortarLine = (y * rows % size) < 6 || (xo * cols % size) < 6;
                    float n = Mathf.PerlinNoise(x * 0.15f, y * 0.15f) * 0.25f + (float)rnd.NextDouble() * 0.08f;
                    Color c = mortarLine ? mortar : Color.Lerp(brick, brick * 0.7f, n);
                    c.a = 1f;
                    t.SetPixel(x, y, c);
                }
            t.Apply(true);
            textures[key] = t;
            return t;
        }

        /// <summary>Corrugated sheet / plank stripes.</summary>
        public static Texture2D Stripes(string key, Color a, Color b, int stripes = 16, int size = 64)
        {
            Texture2D t;
            if (textures.TryGetValue(key, out t)) return t;
            t = new Texture2D(size, size, TextureFormat.RGBA32, true) { wrapMode = TextureWrapMode.Repeat, name = "T_" + key };
            for (int y = 0; y < size; y++)
                for (int x = 0; x < size; x++)
                {
                    float s = Mathf.Sin(x / (float)size * stripes * Mathf.PI * 2f) * 0.5f + 0.5f;
                    Color c = Color.Lerp(a, b, s * 0.8f + Mathf.PerlinNoise(x * 0.2f, y * 0.05f) * 0.2f);
                    c.a = 1f;
                    t.SetPixel(x, y, c);
                }
            t.Apply(true);
            textures[key] = t;
            return t;
        }

        public static Texture2D Solid(Color c)
        {
            string key = "solid_" + ColorUtility.ToHtmlStringRGBA(c);
            Texture2D t;
            if (textures.TryGetValue(key, out t)) return t;
            t = new Texture2D(2, 2);
            t.SetPixels(new[] { c, c, c, c });
            t.Apply();
            textures[key] = t;
            return t;
        }

        // ------------------------------------------------------------------
        // Named palette used across the world
        // ------------------------------------------------------------------
        public static Material Grass { get { return Get("grass", Color.white, 0.05f, Noise("grass", new Color(0.42f, 0.45f, 0.22f), new Color(0.62f, 0.56f, 0.32f), 10f), new Vector2(120, 120)); } }
        public static Material BlackSoil { get { return Get("blacksoil", Color.white, 0.04f, Noise("blacksoil", new Color(0.16f, 0.14f, 0.13f), new Color(0.3f, 0.26f, 0.22f), 14f, 128, 0.2f), new Vector2(40, 40)); } }
        public static Material RedSoil { get { return Get("redsoil", Color.white, 0.04f, Noise("redsoil", new Color(0.55f, 0.25f, 0.14f), new Color(0.72f, 0.42f, 0.25f), 14f, 128, 0.2f), new Vector2(25, 25)); } }
        public static Material Murram { get { return Get("murram", Color.white, 0.05f, Noise("murram", new Color(0.62f, 0.4f, 0.26f), new Color(0.78f, 0.58f, 0.4f), 20f), new Vector2(2, 40)); } }
        public static Material Asphalt { get { return Get("asphalt", Color.white, 0.15f, Noise("asphalt", new Color(0.2f, 0.2f, 0.21f), new Color(0.34f, 0.33f, 0.32f), 30f, 128, 0.3f), new Vector2(2, 60)); } }
        public static Material Concrete { get { return Get("concrete", Color.white, 0.1f, Noise("concrete", new Color(0.62f, 0.61f, 0.58f), new Color(0.78f, 0.77f, 0.74f), 12f), new Vector2(4, 4)); } }
        public static Material Plaster(Color c) { return Get("plaster_" + ColorUtility.ToHtmlStringRGB(c), Color.white, 0.05f, Noise("plaster_" + ColorUtility.ToHtmlStringRGB(c), c * 0.9f, c, 6f, 64, 0.06f), new Vector2(2, 2)); }
        public static Material Brick { get { return Get("brick", Color.white, 0.05f, Bricks("brick", new Color(0.66f, 0.33f, 0.22f), new Color(0.75f, 0.72f, 0.66f)), new Vector2(3, 3)); } }
        public static Material Stone { get { return Get("stone", Color.white, 0.12f, Noise("stone", new Color(0.45f, 0.43f, 0.42f), new Color(0.68f, 0.64f, 0.6f), 6f, 128, 0.25f), new Vector2(1, 1)); } }
        public static Material Granite { get { return Get("granite", Color.white, 0.18f, Noise("granite", new Color(0.5f, 0.46f, 0.44f), new Color(0.74f, 0.7f, 0.66f), 9f, 128, 0.35f), new Vector2(2, 2)); } }
        public static Material TinRoof { get { return Get("tin", Color.white, 0.45f, Stripes("tin", new Color(0.55f, 0.57f, 0.6f), new Color(0.72f, 0.74f, 0.76f)), new Vector2(8, 1), false, 0.4f); } }
        public static Material Wood { get { return Get("wood", Color.white, 0.2f, Stripes("wood", new Color(0.36f, 0.22f, 0.12f), new Color(0.48f, 0.31f, 0.18f), 6), new Vector2(1, 1)); } }
        public static Material Bark { get { return Get("bark", Color.white, 0.05f, Noise("bark", new Color(0.3f, 0.24f, 0.18f), new Color(0.45f, 0.38f, 0.3f), 18f), new Vector2(1, 3)); } }
        public static Material PalmTrunk { get { return Get("palmtrunk", Color.white, 0.05f, Stripes("palmtrunk", new Color(0.28f, 0.24f, 0.17f), new Color(0.45f, 0.4f, 0.3f), 10), new Vector2(3, 1)); } }
        public static Material Water { get { return Get("water", new Color(0.18f, 0.36f, 0.42f, 0.78f), 0.92f, null, null, true); } }
        public static Material Glass { get { return Get("glass", new Color(0.6f, 0.75f, 0.8f, 0.35f), 0.95f, null, null, true); } }
        public static Material Metal(Color c) { return Get("metal_" + ColorUtility.ToHtmlStringRGB(c), c, 0.55f, null, null, false, 0.6f); }
        public static Material Flat(Color c) { return Get("flat_" + ColorUtility.ToHtmlStringRGB(c), c, 0.1f); }
        public static Material Fabric(Color c) { return Get("fabric_" + ColorUtility.ToHtmlStringRGB(c), c, 0.02f); }
        public static Material Leaf(Color c) { return Get("leaf_" + ColorUtility.ToHtmlStringRGB(c), Color.white, 0.25f, Noise("leaf_" + ColorUtility.ToHtmlStringRGB(c), c * 0.7f, c * 1.1f, 20f, 64, 0.3f), new Vector2(2, 2)); }

        /// <summary>Wet ground after rain: darkens the soil materials globally.</summary>
        public static void SetWetness(float wet)
        {
            float k = Mathf.Lerp(1f, 0.68f, Mathf.Clamp01(wet));
            foreach (var key in new[] { "grass", "blacksoil", "redsoil", "murram", "asphalt" })
            {
                Material m;
                if (cache.TryGetValue(key, out m) && m != null)
                {
                    SetColor(m, new Color(k, k, k, 1f));
                    m.SetFloat(urp ? "_Smoothness" : "_Glossiness", Mathf.Lerp(0.05f, 0.45f, wet));
                }
            }
        }
    }
}
