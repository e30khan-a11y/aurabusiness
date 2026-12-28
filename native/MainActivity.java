package app.aurabusiness.global;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends BridgeActivity {
    private static final String GITHUB_LATEST_RELEASE_API =
            "https://api.github.com/repos/e30khan-a11y/aurabusiness/releases/latest";
    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private File pendingApkFile = null;
    private long lastBackPressMs = 0L;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        WebView webView = getBridge().getWebView();
        if (webView != null) {
            WebSettings settings = webView.getSettings();
            settings.setDomStorageEnabled(true);
            settings.setGeolocationEnabled(true);
            settings.setMediaPlaybackRequiresUserGesture(false);
            settings.setCacheMode(WebSettings.LOAD_DEFAULT);

            webView.addJavascriptInterface(new AuraBusinessNativeBridge(), "AuraBusinessNative");

            // Extend BridgeWebChromeClient (no setLayerType override) so English & Persian IME stay 100% smooth
            webView.setWebChromeClient(new BridgeWebChromeClient(getBridge()) {
                @Override
                public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                    if (ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.ACCESS_FINE_LOCATION)
                            != PackageManager.PERMISSION_GRANTED) {
                        ActivityCompat.requestPermissions(MainActivity.this,
                                new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, 201);
                    }
                    callback.invoke(origin, true, false);
                }

                @Override
                public void onPermissionRequest(final PermissionRequest request) {
                    runOnUiThread(() -> {
                        boolean needsAudio = false;
                        boolean needsCamera = false;
                        for (String res : request.getResources()) {
                            if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(res)) needsAudio = true;
                            if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(res)) needsCamera = true;
                        }
                        if (needsAudio && ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.RECORD_AUDIO)
                                != PackageManager.PERMISSION_GRANTED) {
                            ActivityCompat.requestPermissions(MainActivity.this,
                                    new String[]{Manifest.permission.RECORD_AUDIO, Manifest.permission.MODIFY_AUDIO_SETTINGS}, 202);
                        }
                        if (needsCamera && ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.CAMERA)
                                != PackageManager.PERMISSION_GRANTED) {
                            ActivityCompat.requestPermissions(MainActivity.this,
                                    new String[]{Manifest.permission.CAMERA}, 203);
                        }
                        request.grant(request.getResources());
                    });
                }
            });
        }

        // Android Hardware & Gesture Back Button -> closes AI chat / modals / goes back to Dashboard; double-back on Home exits
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView wv = getBridge() != null ? getBridge().getWebView() : null;
                if (wv == null) {
                    handleDoubleBackExit();
                    return;
                }
                wv.evaluateJavascript("(function(){try{return window.auraHandleBack?window.auraHandleBack():false;}catch(e){return false;}})()", value -> {
                    if ("true".equals(value)) return;
                    if (wv.canGoBack()) wv.goBack();
                    else handleDoubleBackExit();
                });
            }
        });
    }

    private void handleDoubleBackExit() {
        long now = System.currentTimeMillis();
        if (now - lastBackPressMs <= 2000L) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) finishAndRemoveTask();
            else finish();
        } else {
            lastBackPressMs = now;
            Toast.makeText(MainActivity.this, "Press Back again to exit", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        if (pendingApkFile != null && pendingApkFile.exists()) {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || getPackageManager().canRequestPackageInstalls()) {
                File apk = pendingApkFile;
                pendingApkFile = null;
                launchApkInstaller(apk);
            }
        }
    }

    private String getAppVersionName() {
        try {
            PackageInfo pInfo = getPackageManager().getPackageInfo(getPackageName(), 0);
            return pInfo.versionName != null ? pInfo.versionName : "1.0.0";
        } catch (Exception e) {
            return "1.0.0";
        }
    }

    private boolean isNewerVersion(String remote, String local) {
        String[] r = remote.replaceFirst("^v", "").split("\\.");
        String[] l = local.replaceFirst("^v", "").split("\\.");
        int len = Math.max(r.length, l.length);
        for (int i = 0; i < len; i++) {
            int rv = i < r.length ? parseIntSafe(r[i]) : 0;
            int lv = i < l.length ? parseIntSafe(l[i]) : 0;
            if (rv > lv) return true;
            if (rv < lv) return false;
        }
        return false;
    }

    private int parseIntSafe(String s) {
        try { return Integer.parseInt(s.replaceAll("[^0-9]", "")); } catch (Exception e) { return 0; }
    }

    private void showToast(final String msg) {
        runOnUiThread(() -> Toast.makeText(MainActivity.this, msg, Toast.LENGTH_LONG).show());
    }

    private void notifyProgress(final String msg, final int pct) {
        runOnUiThread(() -> {
            WebView wv = getBridge() != null ? getBridge().getWebView() : null;
            if (wv != null) {
                String safe = msg.replace("\\", "\\\\").replace("'", "\\'");
                wv.evaluateJavascript("try{window.auraOnUpdateProgress&&window.auraOnUpdateProgress('" + safe + "'," + pct + ");}catch(e){}", null);
            }
        });
    }

    private void refreshLiveWebBundle(final String toastMsg) {
        runOnUiThread(() -> {
            WebView wv = getBridge() != null ? getBridge().getWebView() : null;
            if (wv != null) {
                wv.clearCache(true);
                wv.reload();
            }
            showToast(toastMsg);
        });
    }

    private void launchApkInstaller(File apkFile) {
        runOnUiThread(() -> {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !getPackageManager().canRequestPackageInstalls()) {
                pendingApkFile = apkFile;
                showToast("Please allow 'Install unknown apps' for AuraBusiness, then return to complete the update.");
                Intent settingsIntent = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + getPackageName()));
                settingsIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(settingsIntent);
                return;
            }
            Uri apkUri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", apkFile);
            Intent intent = new Intent(Intent.ACTION_VIEW);
            intent.setDataAndType(apkUri, "application/vnd.android.package-archive");
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(intent);
        });
    }

    private class AuraBusinessNativeBridge {
        @JavascriptInterface
        public String getAppVersion() {
            return getAppVersionName();
        }

        @JavascriptInterface
        public void openExternalUrl(String url) {
            if (url == null || url.isEmpty()) return;
            runOnUiThread(() -> {
                try {
                    Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                    i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(i);
                } catch (Exception e) {
                    showToast("Unable to open browser: " + e.getMessage());
                }
            });
        }

        @JavascriptInterface
        public void checkForUpdate() {
            runUpdate(false);
        }

        @JavascriptInterface
        public void downloadLatestApk() {
            runUpdate(true);
        }

        private void runUpdate(final boolean forceDownload) {
            executor.execute(() -> {
                try {
                    notifyProgress("Checking for AuraBusiness updates...", -1);
                    HttpURLConnection conn = (HttpURLConnection) new URL(GITHUB_LATEST_RELEASE_API).openConnection();
                    conn.setRequestMethod("GET");
                    conn.setRequestProperty("Accept", "application/vnd.github+json");
                    conn.setRequestProperty("User-Agent", "AuraBusiness-Android-Updater");
                    conn.setConnectTimeout(10000);
                    conn.setReadTimeout(15000);

                    if (conn.getResponseCode() != 200) {
                        notifyProgress("No release found yet — web cache refreshed.", -1);
                        refreshLiveWebBundle("AuraBusiness web app refreshed to latest version!");
                        return;
                    }

                    BufferedReader reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
                    StringBuilder sb = new StringBuilder();
                    String line;
                    while ((line = reader.readLine()) != null) sb.append(line);
                    reader.close();

                    JSONObject root = new JSONObject(sb.toString());
                    String remoteVer = root.optString("tag_name", "").trim().replaceFirst("^v", "");
                    String localVer = getAppVersionName();

                    if (!forceDownload && (remoteVer.isEmpty() || !isNewerVersion(remoteVer, localVer))) {
                        notifyProgress("✓ AuraBusiness v" + localVer + " is up to date!", 100);
                        refreshLiveWebBundle("AuraBusiness v" + localVer + " is up to date! Latest web update synced.");
                        return;
                    }

                    JSONArray assets = root.optJSONArray("assets");
                    String apkUrl = "";
                    if (assets != null) {
                        for (int i = 0; i < assets.length(); i++) {
                            JSONObject a = assets.optJSONObject(i);
                            if (a != null && a.optString("name", "").toLowerCase().endsWith(".apk")) {
                                apkUrl = a.optString("browser_download_url", "");
                                break;
                            }
                        }
                    }

                    if (apkUrl.isEmpty()) {
                        notifyProgress("No APK asset attached to release.", -1);
                        refreshLiveWebBundle("Latest web update synced!");
                        return;
                    }

                    String verLabel = remoteVer.isEmpty() ? "latest" : remoteVer;
                    showToast("Downloading AuraBusiness v" + verLabel + "...");
                    notifyProgress("Downloading AuraBusiness v" + verLabel + "...", 0);
                    File dir = new File(getCacheDir(), "updates");
                    if (!dir.exists()) dir.mkdirs();
                    File apkFile = new File(dir, "AuraBusiness-v" + verLabel + ".apk");

                    HttpURLConnection dl = (HttpURLConnection) new URL(apkUrl).openConnection();
                    dl.setInstanceFollowRedirects(true);
                    dl.setRequestProperty("User-Agent", "AuraBusiness-Android-Updater");
                    dl.setConnectTimeout(15000);
                    dl.setReadTimeout(60000);

                    int total = dl.getContentLength();
                    long downloaded = 0L;
                    int lastPct = -1;

                    try (InputStream in = dl.getInputStream(); FileOutputStream out = new FileOutputStream(apkFile)) {
                        byte[] buf = new byte[16384];
                        int n;
                        while ((n = in.read(buf)) != -1) {
                            out.write(buf, 0, n);
                            downloaded += n;
                            if (total > 0) {
                                int pct = (int) Math.min(100, (downloaded * 100L) / total);
                                if (pct != lastPct && (pct % 5 == 0 || pct == 100)) {
                                    lastPct = pct;
                                    notifyProgress("Downloading AuraBusiness v" + verLabel + "... " + pct + "%", pct);
                                }
                            }
                        }
                    }
                    if (apkFile.length() > 100000) {
                        notifyProgress("Opening installer for v" + verLabel + "...", 100);
                        launchApkInstaller(apkFile);
                    } else {
                        notifyProgress("Downloaded update file was incomplete.", -1);
                        showToast("Downloaded update file was incomplete.");
                    }
                } catch (Exception e) {
                    notifyProgress("Update check failed — web cache refreshed.", -1);
                    refreshLiveWebBundle("Synced latest AuraBusiness web update!");
                }
            });
        }
    }
}
