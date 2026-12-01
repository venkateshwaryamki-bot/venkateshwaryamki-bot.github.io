package io.github.venkateshwaryamkibot.dictum;

import android.animation.ValueAnimator;
import android.content.Context;
import android.content.res.Configuration;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Shader;
import android.view.View;
import android.view.animation.LinearInterpolator;

/** Hand-drawn vector UI for the keyboard: icon keys, the gradient mic and the live waveform. No image assets. */
final class Ui {
    private Ui() {}

    /** Colours for dark and light system themes. */
    static final class Palette {
        final int bg, key, keyPressed, fg, muted, accentA, accentB, onAccent, recA, recB, line;
        Palette(boolean dark) {
            if (dark) {
                bg = Color.parseColor("#0a0c11"); key = Color.parseColor("#181c25"); keyPressed = Color.parseColor("#232836");
                fg = Color.parseColor("#f2f4f8"); muted = Color.parseColor("#8a92a6"); line = Color.parseColor("#262b37");
                onAccent = Color.parseColor("#04241b");
            } else {
                bg = Color.parseColor("#eef0f5"); key = Color.parseColor("#ffffff"); keyPressed = Color.parseColor("#e2e6ee");
                fg = Color.parseColor("#0f1422"); muted = Color.parseColor("#687187"); line = Color.parseColor("#dde1ea");
                onAccent = Color.parseColor("#04241b");
            }
            accentA = Color.parseColor("#7af3d0"); accentB = Color.parseColor("#5cc4ff");
            recA = Color.parseColor("#ff7a6b"); recB = Color.parseColor("#ff4d7d");
        }
        static Palette of(Context c) {
            int night = c.getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
            return new Palette(night != Configuration.UI_MODE_NIGHT_NO);
        }
    }

    enum Icon { BACKSPACE, GLOBE, SPARKLE, ENTER, SLIDERS, SPACE, NONE }

    /** A rounded key that draws a 24-unit vector icon (same grid as the web app's SVGs) or a label. */
    static final class Key extends View {
        private final Palette p;
        private final Paint bgPaint = new Paint(Paint.ANTI_ALIAS_FLAG), stroke = new Paint(Paint.ANTI_ALIAS_FLAG), text = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final RectF r = new RectF();
        private final Path path = new Path();
        Icon icon; String label; boolean accent, showLabel; int iconColor;

        Key(Context c, Palette p, Icon icon, String label) {
            super(c);
            this.p = p; this.icon = icon; this.label = label; this.iconColor = p.fg;
            stroke.setStyle(Paint.Style.STROKE); stroke.setStrokeCap(Paint.Cap.ROUND); stroke.setStrokeJoin(Paint.Join.ROUND);
            text.setTextAlign(Paint.Align.CENTER); text.setColor(p.fg);
            text.setTypeface(android.graphics.Typeface.create("sans-serif-medium", android.graphics.Typeface.NORMAL));
            setClickable(true); setFocusable(true);
            setContentDescription(label);
        }

        void setLabel(String l) { label = l; setContentDescription(l); invalidate(); }

        @Override public void setPressed(boolean pressed) { super.setPressed(pressed); invalidate(); }

        @Override protected void onDraw(Canvas c) {
            float d = getResources().getDisplayMetrics().density;
            r.set(2 * d, 3 * d, getWidth() - 2 * d, getHeight() - 3 * d);
            if (accent) bgPaint.setShader(new LinearGradient(r.left, r.top, r.right, r.bottom, p.accentA, p.accentB, Shader.TileMode.CLAMP));
            else { bgPaint.setShader(null); bgPaint.setColor(isPressed() ? p.keyPressed : p.key); }
            if (isPressed() && accent) bgPaint.setAlpha(210); else bgPaint.setAlpha(255);
            c.drawRoundRect(r, 12 * d, 12 * d, bgPaint);

            float cx = getWidth() / 2f, cy = getHeight() / 2f;
            if (icon == Icon.NONE || icon == Icon.SPACE) {
                text.setTextSize((icon == Icon.SPACE ? 13 : 15) * d);
                text.setColor(icon == Icon.SPACE ? p.muted : (accent ? p.onAccent : p.fg));
                Paint.FontMetrics fm = text.getFontMetrics();
                c.drawText(label == null ? "" : label, cx, cy - (fm.ascent + fm.descent) / 2, text);
                return;
            }
            float size = 22 * d, s = size / 24f;
            float tw = 0, gap = 7 * d;
            if (showLabel && label != null) { text.setTextSize(14.5f * d); tw = text.measureText(label); }
            float ix = showLabel ? cx - (size + gap + tw) / 2 : cx - size / 2;
            if (showLabel && label != null) {
                text.setColor(accent ? p.onAccent : p.fg);
                Paint.FontMetrics fm = text.getFontMetrics();
                text.setTextAlign(Paint.Align.LEFT);
                c.drawText(label, ix + size + gap, cy - (fm.ascent + fm.descent) / 2, text);
                text.setTextAlign(Paint.Align.CENTER);
            }
            c.save();
            c.translate(ix, cy - size / 2);
            c.scale(s, s);
            stroke.setStrokeWidth(1.8f);
            stroke.setColor(accent ? p.onAccent : iconColor);
            path.reset();
            switch (icon) {
                case BACKSPACE:
                    path.moveTo(9, 5); path.lineTo(20, 5); path.quadTo(22, 5, 22, 7); path.lineTo(22, 17); path.quadTo(22, 19, 20, 19);
                    path.lineTo(9, 19); path.lineTo(2.5f, 12); path.close();
                    path.moveTo(12, 9.5f); path.lineTo(17, 14.5f); path.moveTo(17, 9.5f); path.lineTo(12, 14.5f);
                    break;
                case GLOBE:
                    path.addCircle(12, 12, 9, Path.Direction.CW);
                    path.addOval(new RectF(8, 3, 16, 21), Path.Direction.CW);
                    path.moveTo(3.5f, 9); path.lineTo(20.5f, 9); path.moveTo(3.5f, 15); path.lineTo(20.5f, 15);
                    break;
                case SPARKLE:
                    path.moveTo(11, 3); path.lineTo(12.9f, 7.9f); path.lineTo(18, 9.8f); path.lineTo(12.9f, 11.7f);
                    path.lineTo(11, 17); path.lineTo(9.1f, 11.7f); path.lineTo(4, 9.8f); path.lineTo(9.1f, 7.9f); path.close();
                    path.moveTo(18.5f, 15); path.lineTo(19.3f, 17); path.lineTo(21.3f, 17.8f); path.lineTo(19.3f, 18.5f);
                    path.lineTo(18.5f, 20.6f); path.lineTo(17.8f, 18.5f); path.lineTo(15.7f, 17.8f); path.lineTo(17.8f, 17); path.close();
                    break;
                case ENTER:
                    path.moveTo(20, 5); path.lineTo(20, 12); path.quadTo(20, 15, 17, 15); path.lineTo(5, 15);
                    path.moveTo(9, 11); path.lineTo(5, 15); path.lineTo(9, 19);
                    break;
                case SLIDERS:
                    path.moveTo(4, 7); path.lineTo(14, 7); path.moveTo(18, 7); path.lineTo(20, 7);
                    path.moveTo(4, 17); path.lineTo(8, 17); path.moveTo(12, 17); path.lineTo(20, 17);
                    path.addCircle(16, 7, 2, Path.Direction.CW); path.addCircle(10, 17, 2, Path.Direction.CW);
                    break;
                default: break;
            }
            c.drawPath(path, stroke);
            c.restore();
        }
    }

    /** The big round microphone: mint→blue gradient at rest, coral→pink with ripples while listening. */
    static final class Mic extends View {
        private final Palette p;
        private final Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG), halo = new Paint(Paint.ANTI_ALIAS_FLAG), icon = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Path path = new Path();
        private boolean on, busy;
        boolean floating; // drawn over other apps: add a soft outline so it stands out on any background
        private float level, phase;
        private final ValueAnimator anim = ValueAnimator.ofFloat(0f, 1f);

        Mic(Context c, Palette p) {
            super(c);
            this.p = p;
            icon.setStyle(Paint.Style.STROKE); icon.setStrokeCap(Paint.Cap.ROUND); icon.setStrokeJoin(Paint.Join.ROUND);
            setClickable(true); setContentDescription("Dictate");
            anim.setDuration(1800); anim.setRepeatCount(ValueAnimator.INFINITE); anim.setInterpolator(new LinearInterpolator());
            anim.addUpdateListener(new ValueAnimator.AnimatorUpdateListener() {
                @Override public void onAnimationUpdate(ValueAnimator a) { phase = (Float) a.getAnimatedValue(); invalidate(); }
            });
        }

        void setOn(boolean v) {
            on = v;
            if (v && !anim.isStarted()) anim.start();
            if (!v) { anim.cancel(); level = 0; }
            setContentDescription(v ? "Stop dictation" : "Dictate");
            invalidate();
        }
        void setBusy(boolean v) { busy = v; invalidate(); }
        void setLevel(float v) { level = level * 0.5f + v * 0.5f; }

        @Override protected void onDetachedFromWindow() { anim.cancel(); super.onDetachedFromWindow(); }

        @Override protected void onDraw(Canvas c) {
            float d = getResources().getDisplayMetrics().density;
            float cx = getWidth() / 2f, cy = getHeight() / 2f;
            float rad = Math.min(cx, cy) - 14 * d;
            if (on) {
                halo.setColor(p.recB);
                for (int i = 0; i < 2; i++) {
                    float t = (phase + i * 0.5f) % 1f;
                    halo.setAlpha((int) (70 * (1 - t)));
                    c.drawCircle(cx, cy, rad * (1 + 0.32f * t) + level * 10 * d, halo);
                }
            }
            if (floating) {
                halo.setAlpha(255); halo.setColor(Color.argb(90, 0, 0, 0));
                c.drawCircle(cx, cy + 1.5f * d, rad + 3 * d, halo);
                halo.setColor(Color.argb(120, 255, 255, 255));
                c.drawCircle(cx, cy, rad + 1.2f * d, halo);
            }
            int a = on ? p.recA : p.accentA, b = on ? p.recB : p.accentB;
            fill.setShader(new LinearGradient(cx - rad, cy - rad, cx + rad, cy + rad, a, b, Shader.TileMode.CLAMP));
            if (isPressed()) fill.setAlpha(225); else fill.setAlpha(255);
            c.drawCircle(cx, cy, rad * (1 + level * 0.06f), fill);

            float size = rad * 0.85f, s = size / 24f;
            c.save(); c.translate(cx - size / 2, cy - size / 2); c.scale(s, s);
            icon.setColor(on ? Color.WHITE : p.onAccent);
            path.reset();
            if (on) {
                icon.setStyle(Paint.Style.FILL);
                c.drawRoundRect(new RectF(7, 7, 17, 17), 2.5f, 2.5f, icon);
            } else if (busy) {
                icon.setStyle(Paint.Style.FILL);
                for (int i = 0; i < 3; i++) c.drawCircle(7 + i * 5, 12, 1.6f, icon);
            } else {
                icon.setStyle(Paint.Style.STROKE); icon.setStrokeWidth(2.1f);
                path.addRoundRect(new RectF(9, 3, 15, 15), 3, 3, Path.Direction.CW);
                path.moveTo(5, 11); path.cubicTo(5, 20.3f, 19, 20.3f, 19, 11);
                path.moveTo(12, 18); path.lineTo(12, 21);
                c.drawPath(path, icon);
            }
            c.restore();
        }
    }

    /** Scrolling level bars drawn either side of the centre, like the web app. */
    static final class Wave extends View {
        private final Palette p;
        private final Paint bar = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final float[] hist = new float[28];
        private float target;
        private boolean on;
        private final RectF r = new RectF();
        private final Runnable tick = new Runnable() { @Override public void run() { step(); } };

        Wave(Context c, Palette p) { super(c); this.p = p; }

        void setOn(boolean v) { on = v; removeCallbacks(tick); if (v) post(tick); else { java.util.Arrays.fill(hist, 0); invalidate(); } }
        void push(float v) { target = Math.max(target, v); }

        private void step() {
            System.arraycopy(hist, 0, hist, 1, hist.length - 1);
            hist[0] = hist[1] + (target - hist[1]) * 0.6f;
            target *= 0.7f;
            invalidate();
            if (on) postDelayed(this.tick, 40);
        }

        @Override protected void onDraw(Canvas c) {
            if (!on) return;
            float d = getResources().getDisplayMetrics().density;
            float w = getWidth(), h = getHeight(), mid = w / 2f, step = 6 * d, bw = 3 * d;
            bar.setColor(p.recB);
            for (int i = 0; i < hist.length; i++) {
                float off = 56 * d + i * step;
                if (mid + off + bw > w) break;
                float bh = Math.max(3 * d, hist[i] * h * 0.9f);
                bar.setAlpha((int) (220 * Math.max(0.1f, 1f - i / (float) hist.length)));
                r.set(mid + off, (h - bh) / 2, mid + off + bw, (h + bh) / 2); c.drawRoundRect(r, bw / 2, bw / 2, bar);
                r.set(mid - off - bw, (h - bh) / 2, mid - off, (h + bh) / 2); c.drawRoundRect(r, bw / 2, bw / 2, bar);
            }
        }
    }
}
