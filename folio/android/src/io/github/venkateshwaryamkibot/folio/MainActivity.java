package io.github.venkateshwaryamkibot.folio;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;

/**
 * Hosts the Folio web app (bundled in assets/www) full-screen and offline.
 * Assets are served from a private https origin so IndexedDB and WebCrypto work normally.
 */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/index.html";
    private static final int REQ_SAVE = 11;
    private static final int REQ_OPEN = 12;

    private WebView web;
    private boolean pageReady;
    private String pendingShare;
    private ValueCallback<Uri[]> fileCallback;
    private String pendingSave;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#0E0E10"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setTextZoom(100);

        web.addJavascriptInterface(new Bridge(), "FolioAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String path = u.getPath();
                if (path == null || path.equals("/")) path = "/index.html";
                try {
                    InputStream in = getAssets().open("www" + path);
                    return new WebResourceResponse(mime(path), mime(path).startsWith("text") || path.endsWith(".js") ? "utf-8" : null, in);
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, null);
                }
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                pageReady = true;
                flushShare();
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                Uri u = Uri.parse(url);
                if (HOST.equals(u.getHost())) return false;
                openExternal(u);
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                String[] types = params.getAcceptTypes();
                boolean images = types != null && types.length > 0 && types[0] != null && types[0].startsWith("image");
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType(images ? "image/*" : "*/*");
                if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try {
                    startActivityForResult(Intent.createChooser(i, images ? "Choose images" : "Choose Folio backup"), REQ_OPEN);
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }
        });

        pendingShare = shareJson(getIntent());
        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(START);
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json";
        return "application/octet-stream";
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        String j = shareJson(intent);
        if (j != null) { pendingShare = j; if (pageReady) flushShare(); }
    }

    private void flushShare() {
        if (pendingShare == null) return;
        js("window.folioReceive && window.folioReceive(" + pendingShare + ")");
        pendingShare = null;
    }

    /** Turns a SEND / SEND_MULTIPLE / PROCESS_TEXT intent into {title,text,images[]} JSON. */
    private String shareJson(Intent in) {
        if (in == null || in.getAction() == null) return null;
        String a = in.getAction();
        try {
            JSONObject o = new JSONObject();
            JSONArray imgs = new JSONArray();
            if (Intent.ACTION_PROCESS_TEXT.equals(a)) {
                CharSequence t = in.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT);
                if (t == null) return null;
                o.put("text", t.toString());
            } else if (Intent.ACTION_SEND.equals(a) || Intent.ACTION_SEND_MULTIPLE.equals(a)) {
                CharSequence t = in.getCharSequenceExtra(Intent.EXTRA_TEXT);
                String subj = in.getStringExtra(Intent.EXTRA_SUBJECT);
                if (t != null) o.put("text", t.toString());
                if (subj != null) o.put("title", subj);
                ArrayList<Uri> uris = new ArrayList<>();
                if (Intent.ACTION_SEND.equals(a)) {
                    Uri u = in.getParcelableExtra(Intent.EXTRA_STREAM);
                    if (u != null) uris.add(u);
                } else {
                    ArrayList<Uri> l = in.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
                    if (l != null) uris.addAll(l);
                }
                for (int i = 0; i < uris.size() && i < 10; i++) {
                    String d = imageDataUrl(uris.get(i));
                    if (d != null) imgs.put(d);
                }
            } else return null;
            o.put("images", imgs);
            if (!o.has("text") && !o.has("title") && imgs.length() == 0) return null;
            return o.toString();
        } catch (Exception e) {
            return null;
        }
    }

    /** Decode, downscale to ≤1600px and JPEG-encode a shared image. */
    private String imageDataUrl(Uri uri) {
        try {
            BitmapFactory.Options b = new BitmapFactory.Options();
            b.inJustDecodeBounds = true;
            InputStream s1 = getContentResolver().openInputStream(uri);
            BitmapFactory.decodeStream(s1, null, b);
            if (s1 != null) s1.close();
            int sample = 1;
            while (Math.max(b.outWidth, b.outHeight) / sample > 3200) sample *= 2;
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inSampleSize = sample;
            InputStream s2 = getContentResolver().openInputStream(uri);
            Bitmap bmp = BitmapFactory.decodeStream(s2, null, o);
            if (s2 != null) s2.close();
            if (bmp == null) return null;
            int w = bmp.getWidth(), h = bmp.getHeight();
            float k = Math.min(1f, 1600f / Math.max(w, h));
            if (k < 1f) bmp = Bitmap.createScaledBitmap(bmp, Math.round(w * k), Math.round(h * k), true);
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            bmp.compress(Bitmap.CompressFormat.JPEG, 84, out);
            return "data:image/jpeg;base64," + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
        } catch (Exception e) {
            return null;
        }
    }

    @Override
    protected void onPause() {
        js("window.folioPause && window.folioPause()");
        super.onPause();
        web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        js("window.folioResume && window.folioResume()");
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.folioBack ? window.folioBack() : false", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (!"true".equals(v)) moveTaskToBack(true);
            }
        });
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_OPEN) {
            if (fileCallback == null) return;
            Uri[] out = null;
            if (res == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    ClipData c = data.getClipData();
                    out = new Uri[c.getItemCount()];
                    for (int i = 0; i < c.getItemCount(); i++) out[i] = c.getItemAt(i).getUri();
                } else if (data.getData() != null) out = new Uri[]{data.getData()};
            }
            fileCallback.onReceiveValue(out);
            fileCallback = null;
        } else if (req == REQ_SAVE) {
            boolean ok = false;
            if (res == RESULT_OK && data != null && data.getData() != null && pendingSave != null) {
                try {
                    OutputStream os = getContentResolver().openOutputStream(data.getData());
                    os.write(pendingSave.getBytes("UTF-8"));
                    os.close();
                    ok = true;
                } catch (Exception ignored) { }
            }
            pendingSave = null;
            js("window.folioSaved && window.folioSaved(" + ok + ")");
        }
    }

    private void js(final String code) {
        if (web == null) return;
        web.post(new Runnable() {
            @Override
            public void run() { web.evaluateJavascript(code, null); }
        });
    }

    private void openExternal(Uri u) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } catch (Exception ignored) { }
    }

    private static String quote(String s) {
        return JSONObject.quote(s == null ? "" : s);
    }

    /** Methods callable from the web app as window.FolioAndroid.* */
    private class Bridge {
        @JavascriptInterface
        public void saveFile(final String name, final String mimeType, final String content) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    pendingSave = content;
                    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    i.setType(mimeType);
                    i.putExtra(Intent.EXTRA_TITLE, name);
                    try { startActivityForResult(i, REQ_SAVE); } catch (Exception e) { pendingSave = null; }
                }
            });
        }

        @JavascriptInterface
        public void share(final String title, final String text) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Intent i = new Intent(Intent.ACTION_SEND);
                    i.setType("text/plain");
                    if (title != null && !title.isEmpty()) i.putExtra(Intent.EXTRA_SUBJECT, title);
                    i.putExtra(Intent.EXTRA_TEXT, text);
                    try { startActivity(Intent.createChooser(i, "Share note")); } catch (Exception ignored) { }
                }
            });
        }

        @JavascriptInterface
        public void openUrl(String url) {
            Uri u = Uri.parse(url);
            String sch = u.getScheme();
            if ("http".equals(sch) || "https".equals(sch) || "mailto".equals(sch) || "tel".equals(sch)) openExternal(u);
        }

        @JavascriptInterface
        public void copy(final String text) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    ClipboardManager cm = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                    if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("Folio", text));
                }
            });
        }

        @JavascriptInterface
        public String readClipboard() {
            try {
                ClipboardManager cm = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                if (cm == null || !cm.hasPrimaryClip() || cm.getPrimaryClip().getItemCount() == 0) return "";
                CharSequence t = cm.getPrimaryClip().getItemAt(0).coerceToText(MainActivity.this);
                return t == null ? "" : t.toString();
            } catch (Exception e) {
                return "";
            }
        }

        /** Match the system bars to the app theme. */
        @JavascriptInterface
        public void setBars(final String hex, final boolean light) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        int c = Color.parseColor(hex);
                        Window w = getWindow();
                        w.setStatusBarColor(c);
                        w.setNavigationBarColor(c);
                        web.setBackgroundColor(c);
                        int f = w.getDecorView().getSystemUiVisibility();
                        int flags = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | (Build.VERSION.SDK_INT >= 26 ? 0x10 : 0);
                        w.getDecorView().setSystemUiVisibility(light ? (f | flags) : (f & ~flags));
                    } catch (Exception ignored) { }
                }
            });
        }
    }
}
