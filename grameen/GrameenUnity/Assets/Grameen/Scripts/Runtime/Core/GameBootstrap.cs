using UnityEngine;

namespace Grameen
{
    /// <summary>Starts GRAMEEN automatically when Play is pressed in any scene that
    /// does not already contain a GameManager. Add a GameObject with
    /// <see cref="DisableGrameenAutoBoot"/> to a scene to opt out.</summary>
    public static class GameBootstrap
    {
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
        static void Boot()
        {
            if (Object.FindObjectOfType<GameManager>() != null) return;
            if (Object.FindObjectOfType<DisableGrameenAutoBoot>() != null) return;
            var go = new GameObject("GRAMEEN");
            go.AddComponent<GameManager>();
        }
    }

    /// <summary>Marker: prevents auto-boot in scenes that are not the game (tools, tests).</summary>
    public class DisableGrameenAutoBoot : MonoBehaviour { }
}
