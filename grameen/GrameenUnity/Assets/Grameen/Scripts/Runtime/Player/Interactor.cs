using System.Collections.Generic;
using UnityEngine;

namespace Grameen
{
    /// <summary>Finds the best interaction target near the player every frame
    /// (world objects, trees, field plots) and exposes its actions to the HUD.</summary>
    public class Interactor : MonoBehaviour
    {
        public IInteractionTarget Current { get; private set; }
        public readonly List<InteractionAction> Actions = new List<InteractionAction>();
        float refresh;

        void Update()
        {
            var gm = GameManager.Instance;
            if (gm == null || gm.Mode != GameMode.Playing) { Current = null; Actions.Clear(); return; }
            var player = gm.Player;
            if (player.InVehicle || player.Busy) { Current = null; Actions.Clear(); return; }

            refresh -= Time.deltaTime;
            if (refresh > 0f && Current != null) { RebuildActions(); HandleKeys(gm); return; }
            refresh = 0.12f;

            Vector3 p = player.transform.position;
            Vector3 fwd = player.transform.forward;
            IInteractionTarget best = null;
            float bestScore = float.MaxValue;

            foreach (var it in Interactable.All)
            {
                if (it == null || !it.isActiveAndEnabled) continue;
                Vector3 d = it.Position - p; d.y *= 0.5f;
                float dist = d.magnitude;
                if (dist > it.radius) continue;
                float facing = Vector3.Dot(fwd, new Vector3(d.x, 0, d.z).normalized);
                float score = dist - facing * 0.6f;
                if (score < bestScore) { bestScore = score; best = it; }
            }

            // Trees are simulated objects, looked up spatially rather than via colliders.
            var tree = gm.Trees.NearestTarget(p, 2.9f);
            if (tree != null)
            {
                Vector3 d = tree.Position - p; d.y = 0;
                float score = d.magnitude - Vector3.Dot(fwd, d.normalized) * 0.6f + 0.4f;
                if (score < bestScore) { bestScore = score; best = tree; }
            }
            if (best == null) best = gm.Crops.PlotTargetAt(p);

            Current = best;
            RebuildActions();
            HandleKeys(gm);
        }

        void RebuildActions()
        {
            Actions.Clear();
            if (Current != null) Current.GetActions(Actions);
        }

        void HandleKeys(GameManager gm)
        {
            if (gm.UI.IsModalOpen) return;
            if (gm.Input.Pressed("interact"))
            {
                foreach (var a in Actions)
                    if (a.enabled && a.callback != null) { a.callback(); break; }
            }
        }
    }
}
