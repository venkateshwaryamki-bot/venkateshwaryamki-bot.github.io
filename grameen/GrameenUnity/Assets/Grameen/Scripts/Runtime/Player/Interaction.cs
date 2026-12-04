using System;
using System.Collections.Generic;
using UnityEngine;

namespace Grameen
{
    /// <summary>One button offered to the player for the current target.</summary>
    public struct InteractionAction
    {
        public string label;
        public Action callback;
        public bool enabled;
        public InteractionAction(string label, Action callback, bool enabled = true) { this.label = label; this.callback = callback; this.enabled = enabled; }
    }

    /// <summary>Anything the player can interact with: world objects, trees, plots.</summary>
    public interface IInteractionTarget
    {
        string Title { get; }
        string Subtitle { get; }
        Vector3 Position { get; }
        void GetActions(List<InteractionAction> actions);
    }

    /// <summary>World object interactable. Builders attach it with lambdas, e.g.
    /// bed.AddComponent&lt;Interactable&gt;().Setup("Bed", a =&gt; a.Add(new InteractionAction("Sleep", Sleep)));</summary>
    public class Interactable : MonoBehaviour, IInteractionTarget
    {
        public static readonly List<Interactable> All = new List<Interactable>();

        public string title = "Object";
        public float radius = 2.4f;
        public Vector3 focusOffset;
        Action<List<InteractionAction>> provider;
        Func<string> subtitleProvider;

        public string Title { get { return title; } }
        public string Subtitle { get { return subtitleProvider != null ? subtitleProvider() : ""; } }
        public Vector3 Position { get { return transform.position + focusOffset; } }

        public Interactable Setup(string title, Action<List<InteractionAction>> provider, Func<string> subtitle = null, float radius = 2.4f)
        {
            this.title = title;
            this.provider = provider;
            this.subtitleProvider = subtitle;
            this.radius = radius;
            return this;
        }

        public void GetActions(List<InteractionAction> actions) { if (provider != null) provider(actions); }

        void OnEnable() { All.Add(this); }
        void OnDisable() { All.Remove(this); }
    }

    /// <summary>Doors swing open automatically when someone approaches.</summary>
    public class AutoDoor : MonoBehaviour
    {
        public float openAngle = 95f;
        public float range = 2.2f;
        float current;
        Quaternion closed;

        void Start() { closed = transform.localRotation; }

        void Update()
        {
            var gm = GameManager.Instance;
            if (gm == null || gm.Player == null) return;
            Vector3 p = gm.Player.transform.position;
            bool near = (p - transform.position).sqrMagnitude < range * range;
            if (!near && gm.Labour != null) near = gm.Labour.AnyNpcNear(transform.position, range);
            current = Mathf.MoveTowards(current, near ? openAngle : 0f, Time.deltaTime * 240f);
            transform.localRotation = closed * Quaternion.Euler(0, current, 0);
        }
    }

    /// <summary>A seat the player can sit on.</summary>
    public class SitPoint : MonoBehaviour { }
}
