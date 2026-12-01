package io.github.venkateshwaryamkibot.dictum;

import android.Manifest;
import android.accessibilityservice.AccessibilityService;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.text.TextUtils;
import android.util.DisplayMetrics;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.HapticFeedbackConstants;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;
import android.widget.TextView;

import org.json.JSONObject;

/**
 * Floating mic for every app. While you are typing anywhere (WhatsApp, Gmail, Chrome, Slack…) a small
 * Dictum bubble floats at the screen edge, above your normal keyboard. Tap it and talk: the text is
 * written straight into the text box you're in. Hold it to talk while held. Drag it to move it.
 *
 * It is an accessibility service because that is the Android API that lets an app place a floating
 * button over other apps and write into their text fields. Dictum reads only the focused text field,
 * and only to insert or polish your dictation.
 */
public class DictumBubble extends AccessibilityService implements Listener.Events {
    private static final int TYPE_ACCESSIBILITY_OVERLAY = 2032; // WindowManager constant (API 22)
    private static final long HOLD_MS = 450;

    private final Handler main = new Handler(Looper.getMainLooper());
    private WindowManager wm;
    private Listener listener;
    private Ui.Palette pal;
    private Ui.Mic bubble;
    private TextView caption, polishChip;
    private WindowManager.LayoutParams bubbleLp, captionLp, chipLp;
    private boolean bubbleShown, captionShown, chipShown, polishing;
    private final StringBuilder session = new StringBuilder();
    private String lastSegment = "";
    private String undoOriginal, undoPolished;

    private int dp(float v) { return (int) TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()); }
    private SharedPreferences pos() { return getSharedPreferences("dictum_bubble", MODE_PRIVATE); }

    @Override protected void onServiceConnected() {
        super.onServiceConnected();
        wm = (WindowManager) getSystemService(WINDOW_SERVICE);
        listener = new Listener(this, this);
        pal = new Ui.Palette(true);
        buildViews();
        refreshVisibility();
    }

    @Override public void onDestroy() {
        if (listener != null) listener.destroy();
        removeAll();
        super.onDestroy();
    }

    @Override public void onInterrupt() { if (listener != null) listener.stop(); }

    // ---------- views ----------
    private void buildViews() {
        bubble = new Ui.Mic(this, pal);
        bubble.floating = true;
        bubble.setOnTouchListener(new BubbleTouch());
        DisplayMetrics dm = getResources().getDisplayMetrics();
        bubbleLp = overlayParams(dp(76), dp(76), true);
        bubbleLp.gravity = Gravity.TOP | Gravity.START;
        bubbleLp.x = pos().getInt("x", dm.widthPixels - dp(76));
        bubbleLp.y = pos().getInt("y", (int) (dm.heightPixels * 0.30f));

        caption = new TextView(this);
        caption.setTextColor(Color.WHITE);
        caption.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        caption.setMaxLines(2);
        caption.setEllipsize(TextUtils.TruncateAt.START);
        caption.setPadding(dp(16), dp(10), dp(16), dp(10));
        GradientDrawable cb = new GradientDrawable();
        cb.setColor(Color.parseColor("#E6101318")); cb.setCornerRadius(dp(18));
        caption.setBackground(cb);
        captionLp = overlayParams(WindowManager.LayoutParams.WRAP_CONTENT, WindowManager.LayoutParams.WRAP_CONTENT, false);
        captionLp.gravity = Gravity.TOP | Gravity.CENTER_HORIZONTAL;
        captionLp.y = dp(56);
        captionLp.width = Math.min(dm.widthPixels - dp(32), dp(520));

        polishChip = new TextView(this);
        polishChip.setText("✦  Polish");
        polishChip.setTextColor(pal.onAccent);
        polishChip.setTypeface(Typeface.DEFAULT_BOLD);
        polishChip.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        polishChip.setGravity(Gravity.CENTER);
        polishChip.setPadding(dp(16), 0, dp(16), 0);
        GradientDrawable pb = new GradientDrawable(GradientDrawable.Orientation.TL_BR, new int[]{pal.accentA, pal.accentB});
        pb.setCornerRadius(dp(20));
        polishChip.setBackground(pb);
        polishChip.setOnClickListener(new View.OnClickListener() { @Override public void onClick(View v) {
            v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY);
            if (undoPolished != null) undoPolish(); else polish(); } });
        chipLp = overlayParams(WindowManager.LayoutParams.WRAP_CONTENT, dp(40), true);
        chipLp.gravity = Gravity.TOP | Gravity.START;
    }

    private WindowManager.LayoutParams overlayParams(int w, int h, boolean touchable) {
        int flags = WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL
                | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS;
        if (!touchable) flags |= WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
        return new WindowManager.LayoutParams(w, h, TYPE_ACCESSIBILITY_OVERLAY, flags, PixelFormat.TRANSLUCENT);
    }

    private void show(View v, WindowManager.LayoutParams lp, boolean on) {
        try {
            boolean shown = v == bubble ? bubbleShown : v == caption ? captionShown : chipShown;
            if (on && !shown) wm.addView(v, lp);
            else if (on) wm.updateViewLayout(v, lp);
            else if (shown) wm.removeView(v);
            if (v == bubble) bubbleShown = on; else if (v == caption) captionShown = on; else chipShown = on;
        } catch (Exception ignored) {}
    }

    private void removeAll() { show(bubble, bubbleLp, false); show(caption, captionLp, false); show(polishChip, chipLp, false); }

    private void setCaption(String text, long hideAfterMs) {
        main.removeCallbacks(hideCaption);
        if (text == null || text.isEmpty()) { show(caption, captionLp, false); return; }
        caption.setText(text);
        show(caption, captionLp, true);
        if (hideAfterMs > 0) main.postDelayed(hideCaption, hideAfterMs);
    }
    private final Runnable hideCaption = new Runnable() { @Override public void run() { show(caption, captionLp, false); } };

    private void showChip(String label) {
        polishChip.setText(label);
        boolean onRight = bubbleLp.x > getResources().getDisplayMetrics().widthPixels / 2;
        polishChip.measure(0, 0);
        int w = polishChip.getMeasuredWidth();
        chipLp.x = onRight ? bubbleLp.x - w - dp(4) : bubbleLp.x + dp(80);
        chipLp.y = bubbleLp.y + dp(18);
        show(polishChip, chipLp, true);
        main.removeCallbacks(hideChip);
        main.postDelayed(hideChip, 7000);
    }
    private final Runnable hideChip = new Runnable() { @Override public void run() { show(polishChip, chipLp, false); undoOriginal = undoPolished = null; } };

    // ---------- when to show the bubble ----------
    @Override public void onAccessibilityEvent(AccessibilityEvent e) {
        main.removeCallbacks(visibilityCheck);
        main.postDelayed(visibilityCheck, 120);
    }
    private final Runnable visibilityCheck = new Runnable() { @Override public void run() { refreshVisibility(); } };

    private void refreshVisibility() {
        if (bubble == null) return;
        boolean busy = listener.isListening() || polishing || chipShown;
        AccessibilityNodeInfo n = busy ? null : focusedField();
        boolean typing = n != null;
        if (n != null) n.recycle();
        show(bubble, bubbleLp, busy || typing);
    }

    /** The editable text field that currently has input focus, outside Dictum itself. */
    private AccessibilityNodeInfo focusedField() {
        AccessibilityNodeInfo n = null;
        try { n = findFocus(AccessibilityNodeInfo.FOCUS_INPUT); } catch (Exception ignored) {}
        if (n == null) return null;
        CharSequence pkg = n.getPackageName();
        if (!n.isEditable() || (pkg != null && pkg.toString().equals(getPackageName()))) { n.recycle(); return null; }
        return n;
    }

    // ---------- dictation ----------
    private boolean hasMic() { return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }

    private boolean startDictation() {
        if (!hasMic()) {
            startActivity(new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK).putExtra("askMic", true));
            return false;
        }
        session.setLength(0); lastSegment = "";
        undoOriginal = undoPolished = null;
        show(polishChip, chipLp, false);
        listener.start(Prefs.get(this).optString("lang", "en-US"));
        return true;
    }

    @Override public void onPartial(String t) { if (!t.isEmpty()) setCaption(t, 0); }

    @Override public void onFinal(String raw) {
        AccessibilityNodeInfo n = focusedField();
        if (n == null) { setCaption("Tap a text box first, then talk", 2500); return; }
        try {
            if (Cleanup.isScratch(raw)) { scratch(n); return; }
            JSONObject s = Prefs.get(this);
            String cleaned = Cleanup.clean(raw, s.optBoolean("commands", true), s.optBoolean("fillers", true), s.optString("dictionary", ""));
            if (cleaned.isEmpty()) return;
            String text = fieldText(n);
            int[] sel = selection(n, text.length());
            String piece = Cleanup.joinSegment(text.substring(0, sel[0]), cleaned);
            if (replaceRange(n, text, sel[0], sel[1], piece)) { session.append(piece); lastSegment = piece; setCaption("Listening…", 0); }
            else setCaption("This app doesn't accept typed-in text here", 3000);
        } finally { n.recycle(); }
    }

    private void scratch(AccessibilityNodeInfo n) {
        String text = fieldText(n);
        int cur = selection(n, text.length())[0];
        if (!lastSegment.isEmpty() && text.substring(0, cur).endsWith(lastSegment)) {
            replaceRange(n, text, cur - lastSegment.length(), cur, "");
            if (session.toString().endsWith(lastSegment)) session.setLength(session.length() - lastSegment.length());
            setCaption("Removed the last sentence", 1800);
        } else setCaption("Nothing to scratch", 1500);
        lastSegment = "";
    }

    @Override public void onLevel(float v) { if (bubble != null) bubble.setLevel(v); }

    @Override public void onState(boolean on) {
        if (bubble == null) return;
        bubble.setOn(on);
        if (on) { setCaption("Listening…", 0); show(bubble, bubbleLp, true); return; }
        JSONObject s = Prefs.get(this);
        boolean hasKey = !s.optString("apiKey").trim().isEmpty();
        if (session.length() > 0 && hasKey && s.optBoolean("autoPolish", false)) { setCaption(null, 0); polish(); }
        else if (session.length() > 0 && hasKey) { setCaption(null, 0); showChip("✦  Polish"); }
        else setCaption(null, 0);
        refreshVisibility();
    }

    @Override public void onError(String m) { setCaption(m, 3500); }

    // ---------- polish ----------
    private void polish() {
        if (polishing || session.length() == 0) return;
        final JSONObject s = Prefs.get(this);
        final String original = session.toString();
        AccessibilityNodeInfo n = focusedField();
        if (n == null) { setCaption("The text box closed", 2000); return; }
        String text = fieldText(n); n.recycle();
        int cur = text.indexOf(original) >= 0 ? text.lastIndexOf(original) : -1;
        if (cur < 0) { setCaption("The text changed; nothing to polish", 2200); show(polishChip, chipLp, false); return; }
        polishing = true; bubble.setBusy(true); show(polishChip, chipLp, false);
        final String mode = s.optString("mode", "clean");
        setCaption("✦ Polishing as " + Prefs.label(s, mode) + "…", 0);
        Polish.run(s.optString("apiKey"), s.optString("model"), Prefs.prompt(s, mode), original.trim(), new Polish.Callback() {
            @Override public void done(String out, String err) {
                polishing = false; bubble.setBusy(false);
                if (err != null) { setCaption(err, 4000); refreshVisibility(); return; }
                AccessibilityNodeInfo n2 = focusedField();
                if (n2 == null) { setCaption("The text box closed", 2000); refreshVisibility(); return; }
                try {
                    String t2 = fieldText(n2);
                    int at = t2.lastIndexOf(original);
                    if (at < 0) { setCaption("The text changed; nothing replaced", 2500); return; }
                    String lead = original.startsWith(" ") ? " " : "";
                    if (replaceRange(n2, t2, at, at + original.length(), lead + out)) {
                        undoOriginal = original; undoPolished = lead + out; session.setLength(0);
                        bubble.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS);
                        setCaption("✓ Polished", 1500);
                        showChip("↺  Undo");
                    }
                } finally { n2.recycle(); refreshVisibility(); }
            }
        });
    }

    private void undoPolish() {
        AccessibilityNodeInfo n = focusedField();
        show(polishChip, chipLp, false);
        if (n == null || undoPolished == null) return;
        try {
            String t = fieldText(n);
            int at = t.lastIndexOf(undoPolished);
            if (at >= 0) { replaceRange(n, t, at, at + undoPolished.length(), undoOriginal); setCaption("Restored your original text", 1600); }
            else setCaption("Can't undo: the text has changed", 2000);
        } finally { n.recycle(); undoOriginal = undoPolished = null; }
    }

    // ---------- reading and writing the focused field ----------
    private static String fieldText(AccessibilityNodeInfo n) {
        CharSequence t = n.getText();
        if (t == null || showingHint(n, t)) return "";
        return t.toString();
    }

    /** True when the field is empty and Android reports its placeholder as its text. */
    private static boolean showingHint(AccessibilityNodeInfo n, CharSequence text) {
        try {
            Object v = AccessibilityNodeInfo.class.getMethod("isShowingHintText").invoke(n);
            if (Boolean.TRUE.equals(v)) return true;
            Object hint = AccessibilityNodeInfo.class.getMethod("getHintText").invoke(n);
            return hint != null && hint.toString().contentEquals(text);
        } catch (Exception e) { return false; }
    }

    private static int[] selection(AccessibilityNodeInfo n, int len) {
        int a = n.getTextSelectionStart(), b = n.getTextSelectionEnd();
        if (a < 0 || a > len || b < 0 || b > len) { a = len; b = len; }
        return new int[]{Math.min(a, b), Math.max(a, b)};
    }

    /** Replace text[start,end) with piece and put the cursor after it. Prefers SET_TEXT, falls back to paste. */
    private boolean replaceRange(AccessibilityNodeInfo n, String text, int start, int end, String piece) {
        String next = text.substring(0, start) + piece + text.substring(end);
        int caret = start + piece.length();
        boolean ok = false;
        if (n.getActionList().contains(AccessibilityNodeInfo.AccessibilityAction.ACTION_SET_TEXT)) {
            Bundle a = new Bundle();
            a.putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, next);
            ok = n.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, a);
            if (ok) {
                n.refresh();
                if (fieldText(n).equals(next)) setSelection(n, caret, caret);
                else ok = false; // some editors (web pages) ignore it: fall back to paste
                if (!ok) { // undo any partial change by restoring the original text first
                    Bundle r = new Bundle(); r.putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, text);
                    n.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, r);
                }
            }
        }
        if (!ok) ok = paste(n, start, end, piece);
        return ok;
    }

    private void setSelection(AccessibilityNodeInfo n, int a, int b) {
        Bundle sel = new Bundle();
        sel.putInt(AccessibilityNodeInfo.ACTION_ARGUMENT_SELECTION_START_INT, a);
        sel.putInt(AccessibilityNodeInfo.ACTION_ARGUMENT_SELECTION_END_INT, b);
        n.performAction(AccessibilityNodeInfo.ACTION_SET_SELECTION, sel);
    }

    private boolean paste(AccessibilityNodeInfo n, int start, int end, String piece) {
        final ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
        final ClipData old = cm.getPrimaryClip();
        cm.setPrimaryClip(ClipData.newPlainText("Dictum", piece));
        setSelection(n, start, end);
        boolean ok = n.performAction(AccessibilityNodeInfo.ACTION_PASTE);
        main.postDelayed(new Runnable() { @Override public void run() {
            try { if (old != null) cm.setPrimaryClip(old); } catch (Exception ignored) {} } }, 600);
        return ok;
    }

    // ---------- touch: tap = start/stop, hold = push-to-talk, drag = move ----------
    private final class BubbleTouch implements View.OnTouchListener {
        private float downX, downY; private int startX, startY; private long downAt;
        private boolean dragging, wasOn, started;
        @Override public boolean onTouch(View v, MotionEvent e) {
            switch (e.getActionMasked()) {
                case MotionEvent.ACTION_DOWN:
                    downX = e.getRawX(); downY = e.getRawY(); startX = bubbleLp.x; startY = bubbleLp.y;
                    downAt = SystemClock.uptimeMillis(); dragging = false; started = false;
                    wasOn = listener.isListening();
                    v.setPressed(true);
                    main.postDelayed(holdStart, 220); // start quickly for push-to-talk unless it turns into a drag
                    return true;
                case MotionEvent.ACTION_MOVE:
                    float dx = e.getRawX() - downX, dy = e.getRawY() - downY;
                    if (!dragging && Math.hypot(dx, dy) > dp(10) && !started) { dragging = true; main.removeCallbacks(holdStart); }
                    if (dragging) {
                        bubbleLp.x = startX + (int) dx; bubbleLp.y = startY + (int) dy;
                        show(bubble, bubbleLp, true);
                    }
                    return true;
                case MotionEvent.ACTION_UP:
                case MotionEvent.ACTION_CANCEL:
                    v.setPressed(false);
                    main.removeCallbacks(holdStart);
                    if (dragging) { snapToEdge(); return true; }
                    long held = SystemClock.uptimeMillis() - downAt;
                    if (wasOn) { v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY); listener.stop(); }
                    else if (started && held > HOLD_MS) { v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY); listener.stop(); }
                    else if (!started && !polishing) { v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY); startDictation(); }
                    return true;
                default: return true;
            }
        }
        private final Runnable holdStart = new Runnable() { @Override public void run() {
            if (!wasOn && !dragging && !polishing) { bubble.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY); started = startDictation(); }
        } };
    }

    private void snapToEdge() {
        DisplayMetrics dm = getResources().getDisplayMetrics();
        int w = dp(76);
        bubbleLp.x = bubbleLp.x + w / 2 < dm.widthPixels / 2 ? 0 : dm.widthPixels - w;
        bubbleLp.y = Math.max(dp(24), Math.min(dm.heightPixels - dp(160), bubbleLp.y));
        show(bubble, bubbleLp, true);
        pos().edit().putInt("x", bubbleLp.x).putInt("y", bubbleLp.y).apply();
    }
}
