package io.github.venkateshwaryamkibot.dictum;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.inputmethodservice.InputMethodService;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.SystemClock;
import android.text.TextUtils;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.HapticFeedbackConstants;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.ExtractedText;
import android.view.inputmethod.ExtractedTextRequest;
import android.view.inputmethod.InputConnection;
import android.view.inputmethod.InputMethodManager;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import org.json.JSONObject;

/**
 * The Dictum voice keyboard: dictate into any app (Gmail, WhatsApp, Slack, Word…),
 * with filler removal, spoken punctuation and one-tap AI polish.
 * Tap the mic to start/stop, or press and hold it to talk while held.
 */
public class DictumKeyboard extends InputMethodService implements Listener.Events {
    private static final long HOLD_MS = 450;

    private Listener listener;
    private Ui.Palette pal;
    private TextView status, modeChip;
    private Ui.Mic mic;
    private Ui.Wave wave;
    private Ui.Key polishKey;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final StringBuilder session = new StringBuilder(); // text committed in the current/last dictation
    private String lastSegment = "";
    private boolean polishing;
    private String undoOriginal, undoPolished; // for "Undo" after a polish

    @Override public void onCreate() { super.onCreate(); listener = new Listener(this, this); }
    @Override public void onDestroy() { listener.destroy(); super.onDestroy(); }

    private int dp(float v) { return (int) TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()); }

    private Ui.Key key(Ui.Icon icon, String label, float weight, int heightDp, View.OnClickListener click) {
        final Ui.Key k = new Ui.Key(this, pal, icon, label);
        if (click != null) {
            final View.OnClickListener c = click;
            k.setOnClickListener(new View.OnClickListener() { @Override public void onClick(View v) {
                v.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP); c.onClick(v); } });
        }
        LinearLayout.LayoutParams lp = weight > 0 ? new LinearLayout.LayoutParams(0, dp(heightDp), weight)
                : new LinearLayout.LayoutParams(dp(heightDp), dp(heightDp));
        k.setLayoutParams(lp);
        return k;
    }

    @Override public View onCreateInputView() {
        pal = Ui.Palette.of(this);
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(pal.bg);
        root.setPadding(dp(6), dp(8), dp(6), dp(8));

        // ── Top bar: style chip · status · settings
        LinearLayout top = new LinearLayout(this);
        top.setGravity(Gravity.CENTER_VERTICAL);
        top.setPadding(dp(4), 0, 0, dp(2));
        modeChip = new TextView(this);
        modeChip.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13.5f);
        modeChip.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
        modeChip.setTextColor(pal.fg);
        modeChip.setGravity(Gravity.CENTER);
        modeChip.setPadding(dp(14), 0, dp(14), 0);
        GradientDrawable chipBg = new GradientDrawable();
        chipBg.setCornerRadius(dp(18)); chipBg.setColor(pal.key); chipBg.setStroke(dp(1), pal.line);
        modeChip.setBackground(chipBg);
        modeChip.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, dp(34)));
        modeChip.setOnClickListener(new View.OnClickListener() { @Override public void onClick(View v) {
            v.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP); cycleMode(); } });
        status = new TextView(this);
        status.setTextColor(pal.muted); status.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13.5f);
        status.setMaxLines(2); status.setEllipsize(TextUtils.TruncateAt.START);
        status.setPadding(dp(12), 0, dp(6), 0);
        status.setLayoutParams(new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1));
        status.setOnClickListener(new View.OnClickListener() { @Override public void onClick(View v) { undoPolish(); } });
        Ui.Key gear = key(Ui.Icon.SLIDERS, "Dictum settings", 0, 40, new View.OnClickListener() {
            @Override public void onClick(View v) { openApp(false); } });
        gear.iconColor = pal.muted;
        top.addView(modeChip); top.addView(status); top.addView(gear);
        root.addView(top);

        // ── Centre: Polish · Mic (with waveform behind) · Backspace
        FrameLayout centre = new FrameLayout(this);
        centre.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, dp(118)));
        wave = new Ui.Wave(this, pal);
        centre.addView(wave, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, dp(70), Gravity.CENTER));
        LinearLayout mid = new LinearLayout(this);
        mid.setGravity(Gravity.CENTER_VERTICAL);
        polishKey = key(Ui.Icon.SPARKLE, "Polish", 1, 50, new View.OnClickListener() { @Override public void onClick(View v) { polish(); } });
        polishKey.showLabel = true;
        polishKey.iconColor = pal.accentA;
        mic = new Ui.Mic(this, pal);
        mic.setLayoutParams(new LinearLayout.LayoutParams(dp(118), dp(118)));
        mic.setOnTouchListener(new MicTouch());
        Ui.Key back = key(Ui.Icon.BACKSPACE, "Delete", 1, 50, null);
        back.setOnTouchListener(new RepeatTouch(new Runnable() { @Override public void run() { backspace(); } }));
        mid.addView(polishKey); mid.addView(mic); mid.addView(back);
        centre.addView(mid, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        root.addView(centre);

        // ── Bottom row: switch keyboard · , · space · . · ? · enter
        LinearLayout bottom = new LinearLayout(this);
        Ui.Key globe = key(Ui.Icon.GLOBE, "Switch keyboard", 1, 50, new View.OnClickListener() {
            @Override public void onClick(View v) { switchKeyboard(); } });
        globe.setOnLongClickListener(new View.OnLongClickListener() { @Override public boolean onLongClick(View v) {
            ((InputMethodManager) getSystemService(INPUT_METHOD_SERVICE)).showInputMethodPicker(); return true; } });
        bottom.addView(globe);
        bottom.addView(key(Ui.Icon.NONE, ",", 0.9f, 50, commit(",")));
        bottom.addView(key(Ui.Icon.SPACE, "Dictum", 3.2f, 50, commit(" ")));
        bottom.addView(key(Ui.Icon.NONE, ".", 0.9f, 50, commit(".")));
        bottom.addView(key(Ui.Icon.NONE, "?", 0.9f, 50, commit("?")));
        Ui.Key enter = key(Ui.Icon.ENTER, "Enter", 1.4f, 50, new View.OnClickListener() { @Override public void onClick(View v) { enter(); } });
        enter.accent = true;
        bottom.addView(enter);
        root.addView(bottom);

        refreshMode();
        return root;
    }

    @Override public void onStartInputView(EditorInfo info, boolean restarting) {
        super.onStartInputView(info, restarting);
        if (!restarting) { session.setLength(0); lastSegment = ""; undoOriginal = undoPolished = null; }
        refreshMode();
        setStatus(hasMic() ? "Tap to talk · hold to push-to-talk" : "Tap the mic to allow microphone access");
    }

    @Override public void onFinishInputView(boolean finishing) {
        listener.stop();
        super.onFinishInputView(finishing);
    }

    // ---------- actions ----------
    private View.OnClickListener commit(final String s) {
        return new View.OnClickListener() { @Override public void onClick(View v) {
            InputConnection ic = getCurrentInputConnection(); if (ic != null) ic.commitText(s, 1); session.setLength(0); clearUndo(); } };
    }

    private boolean hasMic() { return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }

    private void openApp(boolean askMic) {
        Intent i = new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        if (askMic) i.putExtra("askMic", true);
        startActivity(i);
    }

    private boolean startDictation() {
        if (!hasMic()) { openApp(true); return false; }
        session.setLength(0); clearUndo();
        listener.start(Prefs.get(this).optString("lang", "en-US"));
        return true;
    }

    private void backspace() {
        InputConnection ic = getCurrentInputConnection(); if (ic == null) return;
        CharSequence sel = ic.getSelectedText(0);
        if (sel != null && sel.length() > 0) ic.commitText("", 1);
        else { ic.sendKeyEvent(new KeyEvent(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_DEL)); ic.sendKeyEvent(new KeyEvent(KeyEvent.ACTION_UP, KeyEvent.KEYCODE_DEL)); }
        session.setLength(0); clearUndo();
    }

    private void enter() {
        InputConnection ic = getCurrentInputConnection(); if (ic == null) return;
        EditorInfo ei = getCurrentInputEditorInfo();
        int action = ei == null ? EditorInfo.IME_ACTION_NONE : ei.imeOptions & EditorInfo.IME_MASK_ACTION;
        boolean multiLine = ei != null && (ei.inputType & EditorInfo.TYPE_TEXT_FLAG_MULTI_LINE) != 0;
        if (!multiLine && action != EditorInfo.IME_ACTION_NONE && action != EditorInfo.IME_ACTION_UNSPECIFIED
                && (ei.imeOptions & EditorInfo.IME_FLAG_NO_ENTER_ACTION) == 0) ic.performEditorAction(action);
        else ic.commitText("\n", 1);
        session.setLength(0); clearUndo();
    }

    private void switchKeyboard() {
        listener.stop();
        IBinder token = getWindow().getWindow().getAttributes().token;
        InputMethodManager imm = (InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
        if (!imm.switchToLastInputMethod(token)) imm.showInputMethodPicker();
    }

    private void cycleMode() {
        JSONObject s = Prefs.get(this);
        String[] modes = Prefs.modes(s);
        String cur = s.optString("mode", "clean");
        int idx = 0;
        for (int i = 0; i < modes.length; i++) if (modes[i].equals(cur)) idx = i;
        String next = modes[(idx + 1) % modes.length];
        Prefs.setMode(this, next);
        refreshMode();
        setStatus("Polish style: " + Prefs.label(Prefs.get(this), next));
    }

    private void refreshMode() {
        if (modeChip == null) return;
        JSONObject s = Prefs.get(this);
        modeChip.setText("✦  " + Prefs.label(s, s.optString("mode", "clean")) + "  ▾");
    }

    private void clearUndo() { undoOriginal = undoPolished = null; }

    /** Polish: selected text, else the last dictation, else everything in the field. */
    private void polish() {
        if (polishing) return;
        final InputConnection ic = getCurrentInputConnection(); if (ic == null) return;
        listener.stop();
        final JSONObject s = Prefs.get(this);
        if (s.optString("apiKey").trim().isEmpty()) { setStatus("Add your Claude API key in the Dictum app to use Polish"); openApp(false); return; }
        String text; final int mode;
        CharSequence sel = ic.getSelectedText(0);
        CharSequence before = ic.getTextBeforeCursor(Math.max(session.length(), 1) + 2, 0);
        if (sel != null && sel.length() > 0) { text = sel.toString(); mode = 0; }
        else if (session.length() > 0 && before != null && before.toString().endsWith(session.toString())) { text = session.toString(); mode = 1; }
        else {
            ExtractedText et = ic.getExtractedText(new ExtractedTextRequest(), 0);
            if (et == null || et.text == null || et.text.toString().trim().isEmpty()) { setStatus("Dictate something first"); return; }
            text = et.text.toString(); mode = 2;
        }
        final String original = text;
        polishing = true; polishKey.setEnabled(false); polishKey.setLabel("Polishing"); mic.setBusy(true);
        setStatus("Polishing as " + Prefs.label(s, s.optString("mode", "clean")) + "…");
        Polish.run(s.optString("apiKey"), s.optString("model"), Prefs.prompt(s, s.optString("mode", "clean")), original.trim(), new Polish.Callback() {
            @Override public void done(String out, String err) {
                polishing = false; polishKey.setEnabled(true); polishKey.setLabel("Polish"); mic.setBusy(false);
                InputConnection ic2 = getCurrentInputConnection();
                if (err != null || ic2 == null) { setStatus(err != null ? err : "The text field closed"); return; }
                ic2.beginBatchEdit();
                if (mode == 1) {
                    CharSequence b = ic2.getTextBeforeCursor(original.length(), 0);
                    if (b != null && b.toString().equals(original)) ic2.deleteSurroundingText(original.length(), 0);
                    else { ic2.endBatchEdit(); setStatus("Text changed while polishing; nothing replaced"); return; }
                } else if (mode == 2) {
                    ExtractedText et = ic2.getExtractedText(new ExtractedTextRequest(), 0);
                    int len = et != null && et.text != null ? et.text.length() : original.length();
                    ic2.setSelection(0, len);
                }
                String lead = mode == 1 && original.startsWith(" ") ? " " : "";
                ic2.commitText(lead + out, 1);
                ic2.endBatchEdit();
                session.setLength(0);
                undoOriginal = original; undoPolished = lead + out;
                if (mic != null) mic.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS);
                setStatus("✓ Polished · tap here to undo");
            }
        });
    }

    private void undoPolish() {
        if (undoOriginal == null || undoPolished == null) return;
        InputConnection ic = getCurrentInputConnection(); if (ic == null) return;
        CharSequence b = ic.getTextBeforeCursor(undoPolished.length(), 0);
        if (b != null && b.toString().equals(undoPolished)) {
            ic.beginBatchEdit();
            ic.deleteSurroundingText(undoPolished.length(), 0);
            ic.commitText(undoOriginal, 1);
            ic.endBatchEdit();
            setStatus("Restored your original text");
        } else setStatus("Can't undo: the text has changed");
        clearUndo();
    }

    // ---------- Listener.Events ----------
    @Override public void onPartial(String t) { if (!t.isEmpty()) setStatus("“" + t + "”"); }

    @Override public void onFinal(String raw) {
        InputConnection ic = getCurrentInputConnection(); if (ic == null) return;
        if (Cleanup.isScratch(raw)) { scratch(ic); return; }
        JSONObject s = Prefs.get(this);
        String cleaned = Cleanup.clean(raw, s.optBoolean("commands", true), s.optBoolean("fillers", true), s.optString("dictionary", ""));
        if (cleaned.isEmpty()) return;
        CharSequence before = ic.getTextBeforeCursor(3, 0);
        String piece = Cleanup.joinSegment(before == null ? "" : before.toString(), cleaned);
        ic.commitText(piece, 1);
        session.append(piece); lastSegment = piece;
        setStatus("Listening…");
    }

    private void scratch(InputConnection ic) {
        if (lastSegment.isEmpty()) { setStatus("Nothing to scratch"); return; }
        CharSequence b = ic.getTextBeforeCursor(lastSegment.length(), 0);
        if (b != null && b.toString().equals(lastSegment)) {
            ic.deleteSurroundingText(lastSegment.length(), 0);
            if (session.toString().endsWith(lastSegment)) session.setLength(session.length() - lastSegment.length());
            setStatus("Removed the last sentence");
        } else setStatus("Nothing to scratch");
        lastSegment = "";
    }

    @Override public void onLevel(float v) {
        if (mic != null) mic.setLevel(v);
        if (wave != null) wave.push(v);
    }

    @Override public void onState(boolean on) {
        if (mic == null) return;
        mic.setOn(on);
        wave.setOn(on);
        if (!on) {
            JSONObject s = Prefs.get(this);
            if (session.length() > 0 && s.optBoolean("autoPolish", false) && !s.optString("apiKey").isEmpty()) {
                main.postDelayed(new Runnable() { @Override public void run() { polish(); } }, 250);
            } else setStatus(session.length() > 0 ? "Done · tap ✦ Polish to rewrite" : "Tap to talk · hold to push-to-talk");
        } else setStatus("Listening…");
    }

    @Override public void onError(String m) { setStatus(m); }

    private void setStatus(String s) { if (status != null) status.setText(s); }

    /** Tap = start/stop. Press and hold = talk while held (push-to-talk). */
    private final class MicTouch implements View.OnTouchListener {
        private long downAt; private boolean wasOn, started;
        @Override public boolean onTouch(View v, MotionEvent e) {
            switch (e.getAction()) {
                case MotionEvent.ACTION_DOWN:
                    v.setPressed(true);
                    v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY);
                    downAt = SystemClock.uptimeMillis();
                    wasOn = listener.isListening();
                    started = !wasOn && !polishing && startDictation();
                    return true;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    v.setPressed(false);
                    boolean held = SystemClock.uptimeMillis() - downAt > HOLD_MS;
                    if (wasOn || (started && held)) {
                        v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY);
                        listener.stop();
                    }
                    return true;
                default:
                    return true;
            }
        }
    }

    /** Repeats an action while a key is held (backspace). */
    private final class RepeatTouch implements View.OnTouchListener {
        private final Runnable action;
        private final Runnable repeat = new Runnable() { @Override public void run() { action.run(); main.postDelayed(this, 55); } };
        RepeatTouch(Runnable a) { action = a; }
        @Override public boolean onTouch(View v, MotionEvent e) {
            if (e.getAction() == MotionEvent.ACTION_DOWN) {
                v.setPressed(true); v.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP);
                action.run(); main.postDelayed(repeat, 380); return true;
            }
            if (e.getAction() == MotionEvent.ACTION_UP || e.getAction() == MotionEvent.ACTION_CANCEL) { v.setPressed(false); main.removeCallbacks(repeat); return true; }
            return false;
        }
    }
}
