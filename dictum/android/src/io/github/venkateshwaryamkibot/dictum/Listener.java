package io.github.venkateshwaryamkibot.dictum;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;

import java.util.ArrayList;

/**
 * Continuous dictation on top of Android's SpeechRecognizer, which only hears one phrase at a time:
 * it restarts after every phrase until stop() is called.
 */
final class Listener implements RecognitionListener {
    interface Events {
        void onPartial(String text);
        void onFinal(String text);
        void onLevel(float level01);
        void onState(boolean listening);
        void onError(String message);
    }

    private final Context ctx;
    private final Events ev;
    private final Handler main = new Handler(Looper.getMainLooper());
    private SpeechRecognizer sr;
    private boolean wanted;
    private String lang = "en-US";
    private int quickErrors;

    Listener(Context ctx, Events ev) {
        this.ctx = ctx; this.ev = ev;
        am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
        restoreAfterCrash();
    }

    // ---------- silencing the speech service's start/stop beeps ----------
    // Google's recogniser plays a tone every time it starts or stops listening. Because dictation restarts
    // after every phrase, that becomes constant beeping, so we mute the streams it uses while dictating.
    private static final int[] BEEP_STREAMS = {AudioManager.STREAM_MUSIC, AudioManager.STREAM_SYSTEM, AudioManager.STREAM_NOTIFICATION};
    private final AudioManager am;
    private final Runnable unmuteLater = new Runnable() { @Override public void run() { if (!wanted) unmute(); } };

    private SharedPreferences audioPrefs() { return ctx.getSharedPreferences("dictum_audio", Context.MODE_PRIVATE); }

    private void mute() {
        main.removeCallbacks(unmuteLater);
        if (!Prefs.get(ctx).optBoolean("silent", true)) return;
        StringBuilder done = new StringBuilder(audioPrefs().getString("muted", ""));
        for (int st : BEEP_STREAMS) {
            if (done.indexOf("," + st + ",") >= 0) continue;
            try {
                if (!am.isStreamMute(st)) {
                    am.adjustStreamVolume(st, AudioManager.ADJUST_MUTE, 0);
                    if (done.length() == 0) done.append(',');
                    done.append(st).append(',');
                }
            } catch (Exception ignored) { /* e.g. Do Not Disturb rules: skip that stream */ }
        }
        audioPrefs().edit().putString("muted", done.toString()).commit();
    }

    private void unmute() {
        String done = audioPrefs().getString("muted", "");
        for (String part : done.split(",")) {
            if (part.isEmpty()) continue;
            try { am.adjustStreamVolume(Integer.parseInt(part), AudioManager.ADJUST_UNMUTE, 0); } catch (Exception ignored) {}
        }
        audioPrefs().edit().remove("muted").commit();
    }

    /** If the app was killed mid-dictation, give the user their sound back. */
    private void restoreAfterCrash() { if (!audioPrefs().getString("muted", "").isEmpty()) unmute(); }

    boolean isListening() { return wanted; }

    static boolean available(Context c) { return SpeechRecognizer.isRecognitionAvailable(c); }

    void start(String language) {
        if (language != null && !language.isEmpty()) lang = language;
        if (!available(ctx)) { ev.onError("No speech recognition service on this phone. Install or enable Google app / Speech Services."); return; }
        wanted = true; quickErrors = 0;
        mute();
        ev.onState(true);
        listenOnce();
    }

    void stop() {
        if (!wanted) return;
        wanted = false;
        if (sr != null) { try { sr.stopListening(); } catch (Exception ignored) {} }
        ev.onState(false);
        main.postDelayed(new Runnable() { @Override public void run() { if (!wanted) destroy(); } }, 1500);
        main.postDelayed(unmuteLater, 900); // after the recogniser's closing tone
    }

    void destroy() {
        wanted = false;
        main.removeCallbacks(unmuteLater);
        unmute();
        if (sr != null) { try { sr.destroy(); } catch (Exception ignored) {} sr = null; }
    }

    private void listenOnce() {
        if (!wanted) return;
        if (sr == null) { sr = SpeechRecognizer.createSpeechRecognizer(ctx); sr.setRecognitionListener(this); }
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, ctx.getPackageName());
        // Let people pause to think without being cut off.
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 2500L);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 2500L);
        i.putExtra("android.speech.extra.ENABLE_FORMATTING", "quality"); // auto-punctuation on newer phones
        try { sr.startListening(i); } catch (Exception e) { ev.onError("Could not start the microphone."); stop(); }
    }

    private void again() { main.postDelayed(new Runnable() { @Override public void run() { listenOnce(); } }, 60); }

    private static String first(Bundle b) {
        ArrayList<String> r = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return r == null || r.isEmpty() ? "" : r.get(0);
    }

    @Override public void onPartialResults(Bundle b) { String t = first(b); if (!t.isEmpty()) ev.onPartial(t); }
    @Override public void onResults(Bundle b) { quickErrors = 0; String t = first(b); ev.onPartial(""); if (!t.isEmpty()) ev.onFinal(t); again(); }
    @Override public void onRmsChanged(float db) { ev.onLevel(Math.max(0f, Math.min(1f, (db + 2f) / 12f))); }

    @Override public void onError(int error) {
        if (!wanted) return;
        switch (error) {
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS:
                ev.onError("Microphone permission is needed. Open the Dictum app to allow it."); stop(); return;
            case SpeechRecognizer.ERROR_NETWORK:
            case SpeechRecognizer.ERROR_NETWORK_TIMEOUT:
                ev.onError("Speech recognition needs internet, or download an offline language in Google settings."); stop(); return;
            case SpeechRecognizer.ERROR_RECOGNIZER_BUSY:
                destroy(); wanted = true; break;
            case SpeechRecognizer.ERROR_NO_MATCH:
            case SpeechRecognizer.ERROR_SPEECH_TIMEOUT:
                break; // silence: keep listening
            default:
                if (++quickErrors > 4) { ev.onError("Speech recognition stopped (error " + error + ")."); stop(); return; }
        }
        again();
    }

    @Override public void onReadyForSpeech(Bundle b) {}
    @Override public void onBeginningOfSpeech() {}
    @Override public void onBufferReceived(byte[] buffer) {}
    @Override public void onEndOfSpeech() {}
    @Override public void onEvent(int eventType, Bundle params) {}
}
