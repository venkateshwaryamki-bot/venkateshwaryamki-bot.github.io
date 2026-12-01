package io.github.venkateshwaryamkibot.dictum;

import android.os.Handler;
import android.os.Looper;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * AI polish through the Claude Messages API, with the user's own key.
 * Raw HTTP on purpose: this APK is built without Gradle (see build.sh), so it carries no third-party libraries.
 */
final class Polish {
    private Polish() {}

    interface Callback { void done(String text, String error); }

    private static final Handler MAIN = new Handler(Looper.getMainLooper());

    static void run(final String apiKey, final String model, final String system, final String text, final Callback cb) {
        new Thread(new Runnable() {
            @Override public void run() {
                String out = null, err = null;
                try { out = request(apiKey, model, system, text); }
                catch (Exception e) { err = e.getMessage() != null ? e.getMessage() : "AI polish failed."; }
                final String o = out, e2 = err;
                MAIN.post(new Runnable() { @Override public void run() { cb.done(o, e2); } });
            }
        }, "dictum-polish").start();
    }

    private static String request(String apiKey, String model, String system, String text) throws Exception {
        if (apiKey == null || apiKey.trim().isEmpty()) throw new Exception("Add your Claude API key in Dictum settings.");
        if (model == null || model.isEmpty()) model = "claude-opus-5-5";
        boolean opus = "claude-opus-5-5".equals(model);

        JSONObject body = new JSONObject();
        body.put("model", model);
        body.put("max_tokens", 16000);
        body.put("output_config", new JSONObject().put("effort", "low"));
        body.put("system", system);
        body.put("messages", new JSONArray().put(new JSONObject()
                .put("role", "user").put("content", "<transcript>\n" + text + "\n</transcript>")));
        if (opus) body.put("fallbacks", "default"); // retry classifier declines on the recommended model

        HttpURLConnection c = (HttpURLConnection) new URL("https://api.anthropic.com/v1/messages").openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(120000);
        c.setRequestMethod("POST");
        c.setDoOutput(true);
        c.setRequestProperty("content-type", "application/json");
        c.setRequestProperty("x-api-key", apiKey.trim());
        c.setRequestProperty("anthropic-version", "2023-06-01");
        if (opus) c.setRequestProperty("anthropic-beta", "server-side-fallback-2026-07-01");
        OutputStream os = c.getOutputStream();
        os.write(body.toString().getBytes("UTF-8"));
        os.close();

        int code = c.getResponseCode();
        String resp = readAll(code >= 400 ? c.getErrorStream() : c.getInputStream());
        c.disconnect();
        if (code == 401) throw new Exception("Your Claude API key was rejected. Check it in Dictum settings.");
        if (code == 429) throw new Exception("Rate limited by the Claude API. Try again in a moment.");
        if (code >= 500) throw new Exception("The Claude API is busy. Try again shortly.");
        if (code >= 400) {
            String msg = resp;
            try { msg = new JSONObject(resp).getJSONObject("error").optString("message", resp); } catch (Exception ignored) {}
            throw new Exception("Claude API error: " + msg);
        }
        JSONObject r = new JSONObject(resp);
        if ("refusal".equals(r.optString("stop_reason"))) throw new Exception("Claude declined to rewrite this text.");
        JSONArray content = r.optJSONArray("content");
        StringBuilder sb = new StringBuilder();
        if (content != null) for (int i = 0; i < content.length(); i++) {
            JSONObject b = content.getJSONObject(i);
            if ("text".equals(b.optString("type"))) sb.append(b.optString("text"));
        }
        String out = sb.toString().trim();
        if (out.isEmpty()) throw new Exception("Claude returned an empty result.");
        return out;
    }

    private static String readAll(InputStream in) throws Exception {
        if (in == null) return "";
        ByteArrayOutputStream bo = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) > 0) bo.write(buf, 0, n);
        in.close();
        return bo.toString("UTF-8");
    }
}
