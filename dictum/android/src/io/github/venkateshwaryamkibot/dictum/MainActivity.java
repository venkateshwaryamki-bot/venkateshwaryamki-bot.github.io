package io.github.venkateshwaryamkibot.dictum;

import android.Manifest;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.InputStream;

/** Hosts the Dictum web app (from assets) and gives it the phone's speech engine, clipboard and Claude polish. */
public class MainActivity extends Activity implements Listener.Events {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/www/index.html";
    private static final int REQ_MIC = 7;

    private WebView web;
    private Listener listener;
    private String pendingLang;

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        Window w = getWindow();
        boolean dark = (getResources().getConfiguration().uiMode & android.content.res.Configuration.UI_MODE_NIGHT_MASK)
                != android.content.res.Configuration.UI_MODE_NIGHT_NO;
        int bar = Color.parseColor(dark ? "#0a0c11" : "#f5f6fa");
        w.setStatusBarColor(bar);
        w.setNavigationBarColor(bar);
        if (!dark) w.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | 0x10 /* LIGHT_NAVIGATION_BAR, API 26 */);
        w.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);

        listener = new Listener(this, this);
        web = new WebView(this);
        web.setBackgroundColor(bar);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setMediaPlaybackRequiresUserGesture(true);
        web.addJavascriptInterface(new Bridge(), "DictumNative");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
                return asset(req.getUrl());
            }
            @SuppressWarnings("deprecation")
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                Uri u = Uri.parse(url);
                if (HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                return true;
            }
        });
        setContentView(web);
        String extra = getIntent() != null && getIntent().getBooleanExtra("listen", false) ? "?listen=1" : "";
        web.loadUrl(START + extra);
        if (getIntent() != null && getIntent().getBooleanExtra("askMic", false)) askMic();
    }

    /** Serves assets/www/* at https://appassets.androidplatform.net/www/ so ES modules and storage work. */
    private WebResourceResponse asset(Uri u) {
        if (!HOST.equals(u.getHost())) return null;
        String path = u.getPath();
        if (path == null || !path.startsWith("/www/")) return null;
        try {
            InputStream in = getAssets().open(path.substring(1));
            return new WebResourceResponse(mime(path), "utf-8", in);
        } catch (Exception e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, null);
        }
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json";
        return "application/octet-stream";
    }

    private boolean hasMic() { return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }
    private void askMic() { if (!hasMic()) requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC); }

    @Override public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        if (code != REQ_MIC) return;
        js("DictumBridge.resumed()");
        if (hasMic()) { if (pendingLang != null) listener.start(pendingLang); }
        else { js("DictumBridge.state(false)"); js("DictumBridge.error(" + JSONObject.quote("Dictum needs the microphone to hear you. Allow it in Settings › Apps › Dictum › Permissions.") + ")"); }
        pendingLang = null;
    }

    @Override protected void onPause() { super.onPause(); listener.stop(); }
    @Override protected void onResume() { super.onResume(); if (web != null) js("DictumBridge.resumed()"); }
    @Override protected void onDestroy() { listener.destroy(); web.destroy(); super.onDestroy(); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }

    private void js(final String code) {
        runOnUiThread(new Runnable() { @Override public void run() { web.evaluateJavascript("window.DictumBridge&&" + code, null); } });
    }

    // Listener.Events -> web app
    @Override public void onPartial(String t) { js("DictumBridge.partial(" + JSONObject.quote(t) + ")"); }
    @Override public void onFinal(String t) { js("DictumBridge.final(" + JSONObject.quote(t) + ")"); }
    @Override public void onLevel(float v) { js("DictumBridge.level(" + v + ")"); }
    @Override public void onState(boolean on) { js("DictumBridge.state(" + on + ")"); }
    @Override public void onError(String m) { js("DictumBridge.error(" + JSONObject.quote(m) + ")"); }

    /** Methods the web app calls as window.DictumNative.*  (run on a binder thread). */
    final class Bridge {
        @JavascriptInterface public void startListening(final String lang) {
            runOnUiThread(new Runnable() { @Override public void run() {
                if (hasMic()) listener.start(lang); else { pendingLang = lang; askMic(); }
            } });
        }
        @JavascriptInterface public void stopListening() {
            runOnUiThread(new Runnable() { @Override public void run() { listener.stop(); } });
        }
        @JavascriptInterface public void saveSettings(String json) { Prefs.save(MainActivity.this, json); }
        @JavascriptInterface public String loadSettings() { return Prefs.raw(MainActivity.this); }
        @JavascriptInterface public void copy(final String text) {
            runOnUiThread(new Runnable() { @Override public void run() {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                cm.setPrimaryClip(ClipData.newPlainText("Dictum", text));
            } });
        }
        @JavascriptInterface public void share(final String text) {
            runOnUiThread(new Runnable() { @Override public void run() {
                Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text);
                startActivity(Intent.createChooser(i, "Share with"));
            } });
        }
        @JavascriptInterface public void polish(final String id, final String text, final String mode) {
            JSONObject s = Prefs.get(MainActivity.this);
            Polish.run(s.optString("apiKey"), s.optString("model"), Prefs.prompt(s, mode), text, new Polish.Callback() {
                @Override public void done(String out, String err) {
                    js("DictumBridge.polished(" + JSONObject.quote(id) + "," + (out == null ? "null" : JSONObject.quote(out))
                            + "," + (err == null ? "null" : JSONObject.quote(err)) + ")");
                }
            });
        }
        @JavascriptInterface public void openKeyboardSettings() {
            runOnUiThread(new Runnable() { @Override public void run() {
                try { startActivity(new Intent(android.provider.Settings.ACTION_INPUT_METHOD_SETTINGS)); }
                catch (Exception e) { Toast.makeText(MainActivity.this, "Open Settings › System › Keyboard", Toast.LENGTH_LONG).show(); }
            } });
        }
        @JavascriptInterface public void pickKeyboard() {
            runOnUiThread(new Runnable() { @Override public void run() {
                android.view.inputmethod.InputMethodManager imm = (android.view.inputmethod.InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
                imm.showInputMethodPicker();
            } });
        }
        @JavascriptInterface public boolean bubbleEnabled() {
            String list = android.provider.Settings.Secure.getString(getContentResolver(), android.provider.Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES);
            return list != null && list.contains(getPackageName() + "/");
        }
        @JavascriptInterface public void openAccessibilitySettings() {
            runOnUiThread(new Runnable() { @Override public void run() {
                try { startActivity(new Intent(android.provider.Settings.ACTION_ACCESSIBILITY_SETTINGS)); }
                catch (Exception e) { Toast.makeText(MainActivity.this, "Open Settings › Accessibility", Toast.LENGTH_LONG).show(); }
            } });
        }
        /** Android 13+: sideloaded apps must be allowed "restricted settings" here (⋮ menu) before Accessibility. */
        @JavascriptInterface public void openAppInfo() {
            runOnUiThread(new Runnable() { @Override public void run() {
                startActivity(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName())));
            } });
        }
        @JavascriptInterface public boolean micGranted() { return hasMic(); }
        @JavascriptInterface public void requestMic() { runOnUiThread(new Runnable() { @Override public void run() { askMic(); } }); }
        @JavascriptInterface public int sdk() { return android.os.Build.VERSION.SDK_INT; }
        @JavascriptInterface public boolean keyboardEnabled() {
            String list = android.provider.Settings.Secure.getString(getContentResolver(), android.provider.Settings.Secure.ENABLED_INPUT_METHODS);
            return list != null && list.contains(getPackageName());
        }
    }
}
