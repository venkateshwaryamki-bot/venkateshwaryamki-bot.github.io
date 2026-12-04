using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Rendering;

namespace Grameen
{
    /// <summary>Procedural mesh generation: placeholders for every 3D asset in the game.
    /// Each method produces clean, UV-mapped geometry that can later be swapped for
    /// artist-made models without touching gameplay code.</summary>
    public static class ProcMesh
    {
        static readonly Dictionary<string, Mesh> cache = new Dictionary<string, Mesh>();

        public static Mesh Cached(string key, System.Func<Mesh> build)
        {
            Mesh m;
            if (!cache.TryGetValue(key, out m) || m == null) { m = build(); m.name = key; cache[key] = m; }
            return m;
        }

        // ---------------- primitives ----------------

        public static Mesh Box { get { return Cached("box", () => BuildBox(Vector3.one)); } }

        public static Mesh BuildBox(Vector3 size)
        {
            var mb = new MeshBuilder();
            mb.AddBox(Vector3.zero, size, Quaternion.identity);
            return mb.ToMesh();
        }

        public static Mesh Cylinder(int segments = 12) { return Cached("cyl" + segments, () => { var mb = new MeshBuilder(); mb.AddCylinder(Vector3.zero, 0.5f, 0.5f, 1f, segments, true); return mb.ToMesh(); }); }
        public static Mesh Cone(int segments = 12) { return Cached("cone" + segments, () => { var mb = new MeshBuilder(); mb.AddCylinder(Vector3.zero, 0.5f, 0.02f, 1f, segments, true); return mb.ToMesh(); }); }
        public static Mesh Sphere { get { return Cached("sphere", () => { var mb = new MeshBuilder(); mb.AddSphere(Vector3.zero, 0.5f, 2, 0f, 0); return mb.ToMesh(); }); } }
        public static Mesh LowSphere { get { return Cached("lowsphere", () => { var mb = new MeshBuilder(); mb.AddSphere(Vector3.zero, 0.5f, 1, 0f, 0); return mb.ToMesh(); }); } }
        public static Mesh Lumpy(int seed) { return Cached("lumpy" + seed, () => { var mb = new MeshBuilder(); mb.AddSphere(Vector3.zero, 0.5f, 2, 0.18f, seed); return mb.ToMesh(); }); }
        public static Mesh Quad { get { return Cached("quad", () => { var mb = new MeshBuilder(); mb.AddQuad(new Vector3(-0.5f, 0, -0.5f), Vector3.right, Vector3.forward, Vector2.one); return mb.ToMesh(); }); } }
        public static Mesh Disc { get { return Cached("disc", () => { var mb = new MeshBuilder(); mb.AddDisc(Vector3.zero, 0.5f, 16); return mb.ToMesh(); }); } }
        public static Mesh Ring { get { return Cached("ring", () => { var mb = new MeshBuilder(); mb.AddRing(Vector3.zero, 0.42f, 0.5f, 32); return mb.ToMesh(); }); } }

        /// <summary>Instantiates a renderer object.</summary>
        public static GameObject Make(string name, Transform parent, Mesh mesh, Material mat, Vector3 localPos, Vector3 scale, Quaternion? rot = null, bool collider = false, int layer = 0)
        {
            var go = new GameObject(name);
            go.layer = layer;
            go.transform.SetParent(parent, false);
            go.transform.localPosition = localPos;
            go.transform.localRotation = rot ?? Quaternion.identity;
            go.transform.localScale = scale;
            go.AddComponent<MeshFilter>().sharedMesh = mesh;
            var mr = go.AddComponent<MeshRenderer>();
            mr.sharedMaterial = mat;
            if (collider)
            {
                if (mesh == Box) go.AddComponent<BoxCollider>();
                else go.AddComponent<MeshCollider>().sharedMesh = mesh;
            }
            return go;
        }

        /// <summary>Solid box with collider: the basic building block of all architecture.</summary>
        public static GameObject Block(string name, Transform parent, Material mat, Vector3 center, Vector3 size, float yRot = 0f, bool collider = true)
        {
            return Make(name, parent, Box, mat, center, size, Quaternion.Euler(0, yRot, 0), collider);
        }

        // ---------------- trees & plants ----------------

        /// <summary>Oil palm crown: arching pinnate fronds with leaflets, double-sided.</summary>
        public static Mesh PalmCrown(int fronds, float length, int seed)
        {
            return Cached("palmcrown_" + fronds + "_" + length.ToString("0.0") + "_" + seed, () =>
            {
                var mb = new MeshBuilder();
                var rnd = new System.Random(seed);
                for (int f = 0; f < fronds; f++)
                {
                    float yaw = f * 137.5f + (float)rnd.NextDouble() * 15f;
                    float rise = Mathf.Lerp(55f, -5f, (float)rnd.NextDouble()); // upright young fronds to drooping old ones
                    float len = length * Mathf.Lerp(0.75f, 1.05f, (float)rnd.NextDouble());
                    AddFrond(mb, Quaternion.Euler(0, yaw, 0), rise, len);
                }
                return mb.ToMesh();
            });
        }

        static void AddFrond(MeshBuilder mb, Quaternion yaw, float riseDeg, float length)
        {
            const int segs = 8;
            Vector3 prev = Vector3.zero;
            float angle = riseDeg;
            for (int i = 0; i < segs; i++)
            {
                float t = (i + 1f) / segs;
                angle -= 9f; // gravity droop
                Vector3 dir = yaw * (Quaternion.Euler(-angle, 0, 0) * Vector3.forward);
                Vector3 next = prev + dir * (length / segs);
                Vector3 side = yaw * Vector3.right;
                float w = Mathf.Sin(t * Mathf.PI) * length * 0.16f + 0.05f;
                // leaflets: two thin blades per segment, angled down slightly
                Vector3 down = Vector3.down * w * 0.35f;
                mb.AddDoubleQuad(prev, next, next + side * w + down, prev + side * w * 0.8f + down);
                mb.AddDoubleQuad(prev, prev - side * w * 0.8f + down, next - side * w + down, next);
                prev = next;
            }
        }

        /// <summary>Several grouped spheres placed on a canopy shell (fruit, flowers, bunches).</summary>
        public static Mesh Scatter(string key, int count, float shellRadius, float itemRadius, float yMin, float yMax, int seed, float yScale = 1f)
        {
            return Cached("scatter_" + key, () =>
            {
                var mb = new MeshBuilder();
                var rnd = new System.Random(seed);
                for (int i = 0; i < count; i++)
                {
                    float y = Mathf.Lerp(yMin, yMax, (float)rnd.NextDouble());
                    float a = (float)rnd.NextDouble() * Mathf.PI * 2f;
                    float r = Mathf.Sqrt(Mathf.Max(0f, 1f - y * y)) * shellRadius;
                    Vector3 p = new Vector3(Mathf.Cos(a) * r, y * shellRadius * yScale, Mathf.Sin(a) * r);
                    mb.AddSphere(p, itemRadius * Mathf.Lerp(0.8f, 1.15f, (float)rnd.NextDouble()), 0, 0f, 0);
                }
                return mb.ToMesh();
            });
        }

        /// <summary>Row crop clusters for a plot: n x m tufts scaled by growth.</summary>
        public static Mesh CropRows(string key, float sizeX, float sizeZ, float rowSpacing, float plantSpacing, float height, float width, int seed)
        {
            return Cached("crop_" + key, () =>
            {
                var mb = new MeshBuilder();
                var rnd = new System.Random(seed);
                for (float z = rowSpacing * 0.5f; z < sizeZ; z += rowSpacing)
                    for (float x = plantSpacing * 0.5f; x < sizeX; x += plantSpacing)
                    {
                        float h = height * Mathf.Lerp(0.8f, 1.2f, (float)rnd.NextDouble());
                        Vector3 p = new Vector3(x + (float)(rnd.NextDouble() - 0.5) * 0.2f, 0, z);
                        Quaternion q = Quaternion.Euler(0, (float)rnd.NextDouble() * 180f, 0);
                        mb.AddDoubleQuad(p + q * new Vector3(-width, 0, 0), p + q * new Vector3(width, 0, 0), p + q * new Vector3(width * 0.6f, h, 0), p + q * new Vector3(-width * 0.6f, h, 0));
                        q = q * Quaternion.Euler(0, 90, 0);
                        mb.AddDoubleQuad(p + q * new Vector3(-width, 0, 0), p + q * new Vector3(width, 0, 0), p + q * new Vector3(width * 0.6f, h, 0), p + q * new Vector3(-width * 0.6f, h, 0));
                    }
                return mb.ToMesh();
            });
        }

        /// <summary>Grid terrain mesh sampled from a height function.</summary>
        public static Mesh Terrain(float sizeX, float sizeZ, int res, System.Func<float, float, float> height, Vector2 uvScale)
        {
            var verts = new Vector3[(res + 1) * (res + 1)];
            var uvs = new Vector2[verts.Length];
            var tris = new int[res * res * 6];
            for (int z = 0, i = 0; z <= res; z++)
                for (int x = 0; x <= res; x++, i++)
                {
                    float px = -sizeX * 0.5f + sizeX * x / res, pz = -sizeZ * 0.5f + sizeZ * z / res;
                    verts[i] = new Vector3(px, height(px, pz), pz);
                    uvs[i] = new Vector2((float)x / res * uvScale.x, (float)z / res * uvScale.y);
                }
            for (int z = 0, t = 0; z < res; z++)
                for (int x = 0; x < res; x++)
                {
                    int i = z * (res + 1) + x;
                    tris[t++] = i; tris[t++] = i + res + 1; tris[t++] = i + 1;
                    tris[t++] = i + 1; tris[t++] = i + res + 1; tris[t++] = i + res + 2;
                }
            var m = new Mesh { name = "terrain" };
            if (verts.Length > 65000) m.indexFormat = IndexFormat.UInt32;
            m.vertices = verts; m.uv = uvs; m.triangles = tris;
            m.RecalculateNormals();
            m.RecalculateBounds();
            return m;
        }
    }

    /// <summary>Small helper to accumulate geometry and produce a Mesh.</summary>
    public class MeshBuilder
    {
        public readonly List<Vector3> v = new List<Vector3>();
        public readonly List<Vector3> n = new List<Vector3>();
        public readonly List<Vector2> uv = new List<Vector2>();
        public readonly List<int> t = new List<int>();

        public Mesh ToMesh(bool recalcNormals = false)
        {
            var m = new Mesh();
            if (v.Count > 65000) m.indexFormat = IndexFormat.UInt32;
            m.SetVertices(v);
            m.SetUVs(0, uv);
            m.SetTriangles(t, 0);
            if (recalcNormals || n.Count != v.Count) m.RecalculateNormals(); else m.SetNormals(n);
            m.RecalculateBounds();
            return m;
        }

        public void AddQuad(Vector3 origin, Vector3 right, Vector3 up, Vector2 uvSize)
        {
            int i = v.Count;
            Vector3 normal = Vector3.Cross(up, right).normalized;
            v.Add(origin); v.Add(origin + up); v.Add(origin + up + right); v.Add(origin + right);
            for (int k = 0; k < 4; k++) n.Add(normal);
            uv.Add(new Vector2(0, 0)); uv.Add(new Vector2(0, uvSize.y)); uv.Add(new Vector2(uvSize.x, uvSize.y)); uv.Add(new Vector2(uvSize.x, 0));
            t.Add(i); t.Add(i + 1); t.Add(i + 2); t.Add(i); t.Add(i + 2); t.Add(i + 3);
        }

        /// <summary>Quad visible from both sides (leaves, fronds, crop blades).</summary>
        public void AddDoubleQuad(Vector3 a, Vector3 b, Vector3 c, Vector3 d)
        {
            Vector3 normal = Vector3.Cross(b - a, d - a).normalized;
            int i = v.Count;
            v.Add(a); v.Add(b); v.Add(c); v.Add(d);
            for (int k = 0; k < 4; k++) n.Add(normal);
            uv.Add(new Vector2(0, 0)); uv.Add(new Vector2(1, 0)); uv.Add(new Vector2(1, 1)); uv.Add(new Vector2(0, 1));
            t.Add(i); t.Add(i + 1); t.Add(i + 2); t.Add(i); t.Add(i + 2); t.Add(i + 3);
            i = v.Count;
            v.Add(a); v.Add(b); v.Add(c); v.Add(d);
            for (int k = 0; k < 4; k++) n.Add(-normal);
            uv.Add(new Vector2(0, 0)); uv.Add(new Vector2(1, 0)); uv.Add(new Vector2(1, 1)); uv.Add(new Vector2(0, 1));
            t.Add(i); t.Add(i + 2); t.Add(i + 1); t.Add(i); t.Add(i + 3); t.Add(i + 2);
        }

        public void AddBox(Vector3 c, Vector3 s, Quaternion r)
        {
            Vector3 h = s * 0.5f;
            Vector3[] dirs = { Vector3.forward, Vector3.back, Vector3.left, Vector3.right, Vector3.up, Vector3.down };
            foreach (var d in dirs)
            {
                Vector3 up = Mathf.Abs(d.y) > 0.5f ? Vector3.forward : Vector3.up;
                Vector3 right = Vector3.Cross(d, up);
                Vector3 faceCenter = Vector3.Scale(d, h);
                Vector3 rs = Vector3.Scale(right, h), us = Vector3.Scale(up, h);
                Vector3 o = faceCenter - rs - us;
                float uw = Mathf.Abs(Vector3.Dot(right, s)), vh = Mathf.Abs(Vector3.Dot(up, s));
                int i = v.Count;
                v.Add(c + r * o); v.Add(c + r * (o + us * 2f)); v.Add(c + r * (o + us * 2f + rs * 2f)); v.Add(c + r * (o + rs * 2f));
                Vector3 nn = r * d;
                for (int k = 0; k < 4; k++) n.Add(nn);
                uv.Add(new Vector2(0, 0)); uv.Add(new Vector2(0, vh)); uv.Add(new Vector2(uw, vh)); uv.Add(new Vector2(uw, 0));
                t.Add(i); t.Add(i + 1); t.Add(i + 2); t.Add(i); t.Add(i + 2); t.Add(i + 3);
            }
        }

        public void AddCylinder(Vector3 baseCenter, float rBottom, float rTop, float height, int segs, bool caps)
        {
            int start = v.Count;
            for (int i = 0; i <= segs; i++)
            {
                float a = i / (float)segs * Mathf.PI * 2f;
                Vector3 dir = new Vector3(Mathf.Cos(a), 0, Mathf.Sin(a));
                Vector3 slope = new Vector3(0, (rBottom - rTop) / height, 0);
                Vector3 nn = (dir + slope).normalized;
                v.Add(baseCenter + dir * rBottom); n.Add(nn); uv.Add(new Vector2(i / (float)segs, 0));
                v.Add(baseCenter + dir * rTop + Vector3.up * height); n.Add(nn); uv.Add(new Vector2(i / (float)segs, 1));
            }
            for (int i = 0; i < segs; i++)
            {
                int a = start + i * 2;
                t.Add(a); t.Add(a + 1); t.Add(a + 3);
                t.Add(a); t.Add(a + 3); t.Add(a + 2);
            }
            if (caps)
            {
                AddDisc(baseCenter + Vector3.up * height, rTop, segs);
                int c0 = v.Count;
                AddDisc(baseCenter, rBottom, segs);
                // flip bottom cap
                for (int k = c0; k < v.Count; k++) n[k] = Vector3.down;
                for (int k = t.Count - segs * 3; k < t.Count; k += 3) { int tmp = t[k + 1]; t[k + 1] = t[k + 2]; t[k + 2] = tmp; }
            }
        }

        public void AddDisc(Vector3 c, float r, int segs)
        {
            int center = v.Count;
            v.Add(c); n.Add(Vector3.up); uv.Add(new Vector2(0.5f, 0.5f));
            for (int i = 0; i <= segs; i++)
            {
                float a = i / (float)segs * Mathf.PI * 2f;
                v.Add(c + new Vector3(Mathf.Cos(a) * r, 0, Mathf.Sin(a) * r)); n.Add(Vector3.up);
                uv.Add(new Vector2(0.5f + Mathf.Cos(a) * 0.5f, 0.5f + Mathf.Sin(a) * 0.5f));
            }
            for (int i = 0; i < segs; i++) { t.Add(center); t.Add(center + i + 2); t.Add(center + i + 1); }
        }

        public void AddRing(Vector3 c, float r0, float r1, int segs)
        {
            int s = v.Count;
            for (int i = 0; i <= segs; i++)
            {
                float a = i / (float)segs * Mathf.PI * 2f;
                Vector3 d = new Vector3(Mathf.Cos(a), 0, Mathf.Sin(a));
                v.Add(c + d * r0); v.Add(c + d * r1); n.Add(Vector3.up); n.Add(Vector3.up);
                uv.Add(new Vector2(i / (float)segs, 0)); uv.Add(new Vector2(i / (float)segs, 1));
            }
            for (int i = 0; i < segs; i++)
            {
                int a = s + i * 2;
                t.Add(a); t.Add(a + 3); t.Add(a + 1);
                t.Add(a); t.Add(a + 2); t.Add(a + 3);
            }
        }

        /// <summary>Icosphere with optional noise displacement (tree canopies, boulders, fruit).</summary>
        public void AddSphere(Vector3 c, float r, int subdiv, float lumpiness, int seed)
        {
            var verts = new List<Vector3>();
            var faces = new List<int>();
            float p = (1f + Mathf.Sqrt(5f)) / 2f;
            Vector3[] baseV = {
                new Vector3(-1, p, 0), new Vector3(1, p, 0), new Vector3(-1, -p, 0), new Vector3(1, -p, 0),
                new Vector3(0, -1, p), new Vector3(0, 1, p), new Vector3(0, -1, -p), new Vector3(0, 1, -p),
                new Vector3(p, 0, -1), new Vector3(p, 0, 1), new Vector3(-p, 0, -1), new Vector3(-p, 0, 1) };
            foreach (var b in baseV) verts.Add(b.normalized);
            int[] baseF = { 0,11,5, 0,5,1, 0,1,7, 0,7,10, 0,10,11, 1,5,9, 5,11,4, 11,10,2, 10,7,6, 7,1,8,
                            3,9,4, 3,4,2, 3,2,6, 3,6,8, 3,8,9, 4,9,5, 2,4,11, 6,2,10, 8,6,7, 9,8,1 };
            faces.AddRange(baseF);
            for (int s = 0; s < subdiv; s++)
            {
                var mid = new Dictionary<long, int>();
                var nf = new List<int>();
                for (int i = 0; i < faces.Count; i += 3)
                {
                    int a = faces[i], b = faces[i + 1], cc = faces[i + 2];
                    int ab = Mid(verts, mid, a, b), bc = Mid(verts, mid, b, cc), ca = Mid(verts, mid, cc, a);
                    nf.AddRange(new[] { a, ab, ca, b, bc, ab, cc, ca, bc, ab, bc, ca });
                }
                faces = nf;
            }
            int start = v.Count;
            foreach (var d in verts)
            {
                float disp = 1f;
                if (lumpiness > 0f)
                    disp += (Mathf.PerlinNoise(d.x * 1.7f + seed * 3.1f, d.y * 1.7f + d.z * 1.3f + seed) - 0.5f) * 2f * lumpiness;
                v.Add(c + d * r * disp);
                n.Add(d);
                uv.Add(new Vector2(Mathf.Atan2(d.z, d.x) / (2f * Mathf.PI) + 0.5f, d.y * 0.5f + 0.5f));
            }
            // cross(b-a, c-a) points outward for these faces, which is Unity's front face
            for (int i = 0; i < faces.Count; i += 3) { t.Add(start + faces[i]); t.Add(start + faces[i + 1]); t.Add(start + faces[i + 2]); }
        }

        static int Mid(List<Vector3> verts, Dictionary<long, int> cache, int a, int b)
        {
            long key = a < b ? ((long)a << 32) + b : ((long)b << 32) + a;
            int idx;
            if (cache.TryGetValue(key, out idx)) return idx;
            idx = verts.Count;
            verts.Add(((verts[a] + verts[b]) * 0.5f).normalized);
            cache[key] = idx;
            return idx;
        }
    }
}
