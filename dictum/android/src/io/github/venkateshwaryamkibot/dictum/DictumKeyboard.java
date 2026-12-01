package io.github.venkateshwaryamkibot.dictum;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.inputmethodservice.InputMethodService;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.text.TextUtils;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.ExtractedText;
import android.view.inputmethod.ExtractedTextRequest;
import android.view.inputmethod.InputConnection;
import android.view.inputmethod.InputMethodManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

import org.json.JSONObject;

/**
 * The Dictum voice keyboard: dictate into any app (Gmail, WhatsApp, Slack, Word…),
 * with filler removal, spoken punctuation and one-tap AI polish.
 */
public class DictumKeyboard extends InputMethodService implements Listener.Events {
    private static final int BG = Color.parseColor("#0e1014"), SURFACE = Color.parseColor("#1e222b"),
            FG = Color.parseColor("#eef0f4"), MUTED = Color.parseColor("#9aa1b0"),
            ACCENT = Color.parseColor("#6ee7c0"), ON_ACCENT = Color.parseColor("#06281d"), REC = Color.parseColor("#ff5d6c");

    private Listener listener;
    private TextView status;
    private Button mic, modeBtn, polishBtn;
    private GradientDrawable micBg;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final StringBuilder session = new StringBuilder(); // text committed in the current/last dictation
    private String lastSegment = "";
    private boolean polishing;

    @Override public void onCreate() { super.onCreate(); listener = new Listener(this, this); }
    @Override public void onDestroy() { listener.destroy(); super.onDestroy(); }

    private int dp(float v) { return (int) TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()); }

    private GradientDrawable round(int color, float radiusDp) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(color); g.setCornerRadius(dp(radiusDp)); return g;
    }

    private Button key(String label, float weight, View.OnClickListener click) {
        Button b = new Button(this);
        b.setText(label); b.setAllCaps(false); b.setTextColor(FG);
        b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        b.setBackground(round(SURFACE, 12));
        b.setOnClickListener(click);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, dp(48), weight);
        lp.setMargins(dp(3), dp(3), dp(3), dp(3));
        b.setLayoutParams(lp);
        b.setPadding(dp(4), 0, dp(4), 0);
        return b;
    }

    @Override public View onCreateInputView() {
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(BG);
        root.setPadding(dp(8), dp(8), dp(8), dp(10));

        // Row 1: mode + status + settings
        LinearLayout top = new LinearLayout(this);
        top.setGravity(Gravity.CENTER_VERTICAL);
        modeBtn = key("Clean", 0, new View.OnClickListener() { @Override public void onClick(View v) { cycleMode(); } });
        modeBtn.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, dp(40)));
        modeBtn.setPadding(dp(14), 0, dp(14), 0);
        modeBtn.setTextColor(ACCENT);
        status = new TextView(this);
        status.setTextColor(MUTED); status.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        status.setMaxLines(2); status.setEllipsize(TextUtils.TruncateAt.START);
        status.setPadding(dp(12), 0, dp(8), 0);
        status.setLayoutParams(new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1));
        Button gear = key("⚙", 0, new View.OnClickListener() { @Override public void onClick(View v) { openApp(false); } });
        gear.setLayoutParams(new LinearLayout.LayoutParams(dp(44), dp(40)));
        top.addView(modeBtn); top.addView(status); top.addView(gear);
        root.addView(top);

        // Row 2: big mic between polish and backspace
        LinearLayout mid = new LinearLayout(this);
        mid.setGravity(Gravity.CENTER);
        mid.setPadding(0, dp(10), 0, dp(10));
        polishBtn = key("✨ Polish", 1, new View.OnClickListener() { @Override public void onClick(View v) { polish(); } });
        mic = new Button(this);
        mic.setText("🎙"); mic.setTextSize(TypedValue.COMPLEX_UNIT_SP, 30);
        micBg = new GradientDrawable(); micBg.setShape(GradientDrawable.OVAL); micBg.setColor(ACCENT);
        mic.setBackground(micBg); mic.setTextColor(ON_ACCENT);
        LinearLayout.LayoutParams mlp = new LinearLayout.LayoutParams(dp(84), dp(84));
        mlp.setMargins(dp(16), 0, dp(16), 0);
        mic.setLayoutParams(mlp);
        mic.setContentDescription("Dictate");
        mic.setOnClickListener(new View.OnClickListener() { @Override public void onClick(View v) { toggle(); } });
        Button back = key("⌫", 1, null);
        back.setTextSize(TypedValue.COMPLEX_UNIT_SP, 20);
        back.setOnTouchListener(new RepeatTouch(new Runnable() { @Override public void run() { backspace(); } }));
        mid.addView(polishBtn); mid.addView(mic); mid.addView(back);
        root.addView(mid);

        // Row 3: switch keyboard, punctuation, space, enter
        LinearLayout bottom = new LinearLayout(this);
        Button globe = key("🌐", 1, new View.OnClickListener() { @Override public void onClick(View v) { switchKeyboard(); } });
        globe.setOnLongClickListener(new View.OnLongClickListener() { @Override public boolean onLongClick(View v) {
            ((InputMethodManager) getSystemService(INPUT_METHOD_SERVICE)).showInputMethodPicker(); return true; } });
        bottom.addView(globe);
        bottom.addView(key(",", 1, commit(",")));
        Button space = key("space", 3.2f, commit(" "));
        space.setTextColor(MUTED);
        bottom.addView(space);
        bottom.addView(key(".", 1, commit(".")));
        bottom.addView(key("?", 1, commit("?")));
        Button enter = key("⏎", 1.4f, new View.OnClickListener() { @Override public void onClick(View v) { enter(); } });
        enter.setBackground(round(ACCENT, 12)); enter.setTextColor(ON_ACCENT); enter.setTypeface(Typeface.DEFAULT_BOLD);
        bottom.addView(enter);
        root.addView(bottom);

        refreshMode();
        return root;
    }

    @Override public void onStartInputView(EditorInfo info, boolean restarting) {
        super.onStartInputView(info, restarting);
        if (!restarting) { session.setLength(0); lastSegment = ""; }
        refreshMode();
        setStatus(hasMic() ? "Tap the mic and talk" : "Tap the mic to allow microphone access");
    }

    @Override public void onFinishInputView(boolean finishing) {
        listener.stop();
        super.onFinishInputView(finishing);
    }

    // ---------- actions ----------
    private View.OnClickListener commit(final String s) {
        return new View.OnClickListener() { @Override public void onClick(View v) {
            InputConnection ic = getCurrentInputConnection(); if (ic != null) ic.commitText(s, 1); session.setLength(0); } };
    }

    private boolean hasMic() { return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }

    private void openApp(boolean askMic) {
        Intent i = new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        if (askMic) i.putExtra("askMic", true);
        startActivity(i);
    }

    private void toggle() {
        if (listener.isListening()) { listener.stop(); return; }
        if (!hasMic()) { openApp(true); return; }
        session.setLength(0);
        listener.start(Prefs.get(this).optString("lang", "en-US"));
    }

    private void backspace() {
        InputConnection ic = getCurrentInputConnection(); if (ic == null) return;
        CharSequence sel = ic.getSelectedText(0);
        if (sel != null && sel.length() > 0) ic.commitText("", 1);
        else { ic.sendKeyEvent(new KeyEvent(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_DEL)); ic.sendKeyEvent(new KeyEvent(KeyEvent.ACTION_UP, KeyEvent.KEYCODE_DEL)); }
        session.setLength(0);
    }

    private void enter() {
        InputConnection ic = getCurrentInputConnection(); if (ic == null) return;
        EditorInfo ei = getCurrentInputEditorInfo();
        int action = ei == null ? EditorInfo.IME_ACTION_NONE : ei.imeOptions & EditorInfo.IME_MASK_ACTION;
        boolean multiLine = ei != null && (ei.inputType & EditorInfo.TYPE_TEXT_FLAG_MULTI_LINE) != 0;
        if (!multiLine && action != EditorInfo.IME_ACTION_NONE && action != EditorInfo.IME_ACTION_UNSPECIFIED
                && (ei.imeOptions & EditorInfo.IME_FLAG_NO_ENTER_ACTION) == 0) ic.performEditorAction(action);
        else ic.commitText("\n", 1);
        session.setLength(0);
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
        if (modeBtn == null) return;
        JSONObject s = Prefs.get(this);
        modeBtn.setText(Prefs.label(s, s.optString("mode", "clean")) + " ▾");
    }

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
        polishing = true; polishBtn.setEnabled(false); polishBtn.setText("…");
        setStatus("Polishing as " + Prefs.label(s, s.optString("mode", "clean")) + "…");
        Polish.run(s.optString("apiKey"), s.optString("model"), Prefs.prompt(s, s.optString("mode", "clean")), original.trim(), new Polish.Callback() {
            @Override public void done(String out, String err) {
                polishing = false; polishBtn.setEnabled(true); polishBtn.setText("✨ Polish");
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
                setStatus("Polished ✓");
            }
        });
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
            setStatus("Removed last sentence");
        } else setStatus("Nothing to scratch");
        lastSegment = "";
    }

    @Override public void onLevel(float v) {
        if (mic != null) { float s = 1f + v * 0.12f; mic.setScaleX(s); mic.setScaleY(s); }
    }

    @Override public void onState(boolean on) {
        if (mic == null) return;
        micBg.setColor(on ? REC : ACCENT);
        mic.setText(on ? "■" : "🎙");
        mic.setTextColor(on ? Color.WHITE : ON_ACCENT);
        if (!on) {
            mic.setScaleX(1f); mic.setScaleY(1f);
            JSONObject s = Prefs.get(this);
            if (session.length() > 0 && s.optBoolean("autoPolish", false) && !s.optString("apiKey").isEmpty()) {
                main.postDelayed(new Runnable() { @Override public void run() { polish(); } }, 250);
            } else setStatus(session.length() > 0 ? "Done. Tap ✨ Polish to rewrite" : "Tap the mic and talk");
        } else setStatus("Listening…");
    }

    @Override public void onError(String m) { setStatus(m); }

    private void setStatus(String s) { if (status != null) status.setText(s); }

    /** Repeats an action while a key is held (backspace). */
    private final class RepeatTouch implements View.OnTouchListener {
        private final Runnable action;
        private final Runnable repeat = new Runnable() { @Override public void run() { action.run(); main.postDelayed(this, 60); } };
        RepeatTouch(Runnable a) { action = a; }
        @Override public boolean onTouch(View v, MotionEvent e) {
            if (e.getAction() == MotionEvent.ACTION_DOWN) { v.setPressed(true); action.run(); main.postDelayed(repeat, 400); return true; }
            if (e.getAction() == MotionEvent.ACTION_UP || e.getAction() == MotionEvent.ACTION_CANCEL) { v.setPressed(false); main.removeCallbacks(repeat); return true; }
            return false;
        }
    }
}
