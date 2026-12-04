using System.Collections.Generic;
using UnityEngine;

namespace Grameen
{
    /// <summary>Collects static geometry per material and emits one combined mesh per
    /// material (a few draw calls for hundreds of fence posts, walls and props).
    /// Colliders are emitted separately as lightweight BoxColliders.</summary>
    public class StaticBatch
    {
        readonly Dictionary<Material, MeshBuilder> builders = new Dictionary<Material, MeshBuilder>();
        readonly List<KeyValuePair<Vector3, Vector3>> colliders = new List<KeyValuePair<Vector3, Vector3>>();
        readonly List<float> colliderRot = new List<float>();
        readonly int layer;

        public StaticBatch(int layer = 0) { this.layer = layer; }

        MeshBuilder B(Material m)
        {
            MeshBuilder b;
            if (!builders.TryGetValue(m, out b)) { b = new MeshBuilder(); builders[m] = b; }
            return b;
        }

        public void Box(Material m, Vector3 center, Vector3 size, float yRot = 0f, bool collide = false)
        {
            B(m).AddBox(center, size, Quaternion.Euler(0, yRot, 0));
            if (collide) { colliders.Add(new KeyValuePair<Vector3, Vector3>(center, size)); colliderRot.Add(yRot); }
        }

        public void Cylinder(Material m, Vector3 baseCenter, float r0, float r1, float h, int segs = 10)
        {
            B(m).AddCylinder(baseCenter, r0, r1, h, segs, true);
        }

        public void Sphere(Material m, Vector3 c, float r, int subdiv = 1, float lump = 0f, int seed = 0)
        {
            B(m).AddSphere(c, r, subdiv, lump, seed);
        }

        /// <summary>Scaled/rotated copy of an arbitrary mesh.</summary>
        public void Mesh(Material m, Mesh mesh, Vector3 pos, Quaternion rot, Vector3 scale)
        {
            var b = B(m);
            var mat = Matrix4x4.TRS(pos, rot, scale);
            int start = b.v.Count;
            var verts = mesh.vertices; var norms = mesh.normals; var uvs = mesh.uv; var tris = mesh.triangles;
            for (int i = 0; i < verts.Length; i++)
            {
                b.v.Add(mat.MultiplyPoint3x4(verts[i]));
                b.n.Add(norms.Length == verts.Length ? (rot * norms[i]) : Vector3.up);
                b.uv.Add(uvs.Length == verts.Length ? uvs[i] : Vector2.zero);
            }
            for (int i = 0; i < tris.Length; i++) b.t.Add(start + tris[i]);
        }

        /// <summary>Wall segment from a to b (x/z), with base height and top height.</summary>
        public void Wall(Material m, Vector2 a, Vector2 b, float y0, float y1, float thickness, bool collide = true)
        {
            Vector2 d = b - a;
            float len = d.magnitude;
            if (len < 0.01f) return;
            float yaw = Mathf.Atan2(d.x, d.y) * Mathf.Rad2Deg;
            Vector2 c = (a + b) * 0.5f;
            Box(m, new Vector3(c.x, (y0 + y1) * 0.5f, c.y), new Vector3(thickness, y1 - y0, len), yaw, collide);
        }

        public Transform Finish(Transform parent, string name, bool castShadows = true)
        {
            var root = new GameObject(name).transform;
            root.SetParent(parent, false);
            foreach (var kv in builders)
            {
                if (kv.Value.v.Count == 0) continue;
                var go = new GameObject(kv.Key.name);
                go.layer = layer;
                go.isStatic = true;
                go.transform.SetParent(root, false);
                go.AddComponent<MeshFilter>().sharedMesh = kv.Value.ToMesh();
                var mr = go.AddComponent<MeshRenderer>();
                mr.sharedMaterial = kv.Key;
                mr.shadowCastingMode = castShadows ? UnityEngine.Rendering.ShadowCastingMode.On : UnityEngine.Rendering.ShadowCastingMode.Off;
            }
            for (int i = 0; i < colliders.Count; i++)
            {
                var c = new GameObject("col");
                c.isStatic = true;
                c.transform.SetParent(root, false);
                c.transform.localPosition = colliders[i].Key;
                c.transform.localRotation = Quaternion.Euler(0, colliderRot[i], 0);
                c.AddComponent<BoxCollider>().size = colliders[i].Value;
            }
            return root;
        }
    }
}
