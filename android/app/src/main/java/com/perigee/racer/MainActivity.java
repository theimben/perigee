package com.perigee.racer;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.hardware.input.InputManager;
import android.media.AudioManager;
import android.os.Bundle;
import android.os.Vibrator;
import android.view.InputDevice;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.Surface;
import android.view.View;
import android.view.WindowManager;
import android.net.Uri;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;

/** Full-screen host for the game. Feeds it tilt and controller state once per frame. */
public class MainActivity extends Activity implements SensorEventListener, InputManager.InputDeviceListener {
    // Bit order shared with src/input.js
    private static final int A = 0, B = 1, X = 2, Y = 3, LB = 4, RB = 5, MENU = 6, VIEW = 7, UP = 8, DOWN = 9, LEFT = 10, RIGHT = 11, BACK = 12;

    private WebView web;
    private SensorManager sensors;
    private Sensor tiltSensor;
    private InputManager inputs;

    private final Object lock = new Object();
    private float tilt, lx, ly, rx, ry, lt, rt;
    private boolean hasTilt, lowPass, l2, r2;
    private final float[] g = new float[3];
    private int keysHeld, hatHeld, latched, rotation, sensorCount;
    private String padName = "";
    private int padId = -1;
    private String link = "";
    private PermissionRequest asking;
    private String askingFor;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        useCutoutArea();
        setVolumeControlStream(AudioManager.STREAM_MUSIC);

        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(255, 61, 18));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() { @Override public void run() { askFor(request); } });
            }
        });
        web.addJavascriptInterface(new Bridge(), "PerigeeNative");
        setContentView(web);
        immersive();

        sensors = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
        if (sensors != null) {
            tiltSensor = sensors.getDefaultSensor(Sensor.TYPE_GRAVITY);
            if (tiltSensor == null) {
                tiltSensor = sensors.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
                lowPass = true;
            }
        }
        inputs = (InputManager) getSystemService(Context.INPUT_SERVICE);
        takeLink(getIntent());
        findPad();
        web.loadUrl("file:///android_asset/index.html");
        web.requestFocus();
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        takeLink(i);
    }

    /** Invites look like perigee://join?s=server&c=123456. The game checks the contents. */
    private void takeLink(Intent i) {
        if (i == null || i.getData() == null || !"perigee".equals(i.getData().getScheme())) return;
        String s = i.getData().toString();
        if (s.length() < 300) synchronized (lock) { link = s; }
        i.setData(null);
    }

    /** Only the game's own page runs here. It may ask for the microphone, for voice chat, or the camera, to scan the code on a TV. */
    private void askFor(PermissionRequest request) {
        String[] want = request.getResources();
        String res = want.length == 1 ? want[0] : "";
        String need = PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(res) ? Manifest.permission.RECORD_AUDIO
                : PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(res) ? Manifest.permission.CAMERA : null;
        if (need == null || !"file".equals(request.getOrigin().getScheme())) {
            request.deny();
        } else if (checkSelfPermission(need) == PackageManager.PERMISSION_GRANTED) {
            request.grant(new String[] {res});
        } else {
            if (asking != null) asking.deny();
            asking = request;
            askingFor = res;
            requestPermissions(new String[] {need}, 1);
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] names, int[] results) {
        super.onRequestPermissionsResult(code, names, results);
        PermissionRequest r = asking;
        asking = null;
        if (r == null) return;
        if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) r.grant(new String[] {askingFor});
        else r.deny();
    }

    /** Draw behind the camera cutout. The field arrived in API 28, so it is set by name. */
    private void useCutoutArea() {
        try {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(p, 1);
            getWindow().setAttributes(p);
        } catch (Exception ignored) {
            // Older Android: no cutouts to worry about.
        }
    }

    private void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) immersive();
    }

    @Override
    protected void onResume() {
        super.onResume();
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
        web.onResume();
        web.requestLayout();
        web.evaluateJavascript("window.perigeeResume&&perigeeResume()", null);
        if (tiltSensor != null) sensors.registerListener(this, tiltSensor, SensorManager.SENSOR_DELAY_GAME);
        if (inputs != null) inputs.registerInputDeviceListener(this, null);
        findPad();
        immersive();
    }

    @Override
    protected void onPause() {
        web.evaluateJavascript("window.perigeePause&&perigeePause()", null);
        if (sensors != null) sensors.unregisterListener(this);
        if (inputs != null) inputs.unregisterInputDeviceListener(this);
        clearPad();
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        synchronized (lock) { latched |= 1 << BACK; }
    }

    // ---------------------------------------------------------------- tilt

    @Override
    public void onSensorChanged(SensorEvent e) {
        // A half-turn between the two landscape positions sends no callback, so poll for it.
        if (sensorCount++ % 15 == 0) rotation = getWindowManager().getDefaultDisplay().getRotation();
        float k = lowPass && hasTilt ? 0.25f : 1f;
        for (int i = 0; i < 3; i++) g[i] += (e.values[i] - g[i]) * k;
        float len = (float) Math.sqrt(g[0] * g[0] + g[1] * g[1] + g[2] * g[2]);
        if (len < 1f) return;
        // How far the right-hand end of the screen dips below level.
        float dip = rotation == Surface.ROTATION_90 ? g[1] : rotation == Surface.ROTATION_270 ? -g[1]
                : rotation == Surface.ROTATION_180 ? g[0] : -g[0];
        float a = (float) Math.asin(Math.max(-1f, Math.min(1f, dip / len)));
        synchronized (lock) { tilt = a; hasTilt = true; }
    }

    @Override
    public void onAccuracyChanged(Sensor s, int accuracy) { }

    // ---------------------------------------------------------------- controller

    private static int bitFor(int code) {
        switch (code) {
            case KeyEvent.KEYCODE_BUTTON_A: case KeyEvent.KEYCODE_DPAD_CENTER: return A;
            case KeyEvent.KEYCODE_BUTTON_B: return B;
            case KeyEvent.KEYCODE_BUTTON_X: return X;
            case KeyEvent.KEYCODE_BUTTON_Y: return Y;
            case KeyEvent.KEYCODE_BUTTON_L1: return LB;
            case KeyEvent.KEYCODE_BUTTON_R1: return RB;
            case KeyEvent.KEYCODE_BUTTON_START: case KeyEvent.KEYCODE_MENU: return MENU;
            case KeyEvent.KEYCODE_BUTTON_SELECT: case KeyEvent.KEYCODE_BACK: return VIEW;
            case KeyEvent.KEYCODE_DPAD_UP: return UP;
            case KeyEvent.KEYCODE_DPAD_DOWN: return DOWN;
            case KeyEvent.KEYCODE_DPAD_LEFT: return LEFT;
            case KeyEvent.KEYCODE_DPAD_RIGHT: return RIGHT;
            default: return -1;
        }
    }

    private static boolean fromPad(int source) {
        return (source & InputDevice.SOURCE_GAMEPAD) == InputDevice.SOURCE_GAMEPAD
                || (source & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK;
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        int code = e.getKeyCode();
        InputDevice d = e.getDevice();
        boolean pad = KeyEvent.isGamepadButton(code) || fromPad(e.getSource()) || (d != null && isPad(d));
        if (pad) {
            boolean down = e.getAction() == KeyEvent.ACTION_DOWN;
            if (code == KeyEvent.KEYCODE_BUTTON_L2 || code == KeyEvent.KEYCODE_BUTTON_R2) {
                synchronized (lock) { if (code == KeyEvent.KEYCODE_BUTTON_L2) l2 = down; else r2 = down; }
                return true;
            }
            int bit = bitFor(code);
            if (bit >= 0) {
                synchronized (lock) {
                    if (down) {
                        if (e.getRepeatCount() == 0) latched |= 1 << bit;
                        keysHeld |= 1 << bit;
                    } else {
                        keysHeld &= ~(1 << bit);
                    }
                }
                if (padId < 0) findPad();
                return true;
            }
        }
        return super.dispatchKeyEvent(e);
    }

    @Override
    public boolean dispatchGenericMotionEvent(MotionEvent e) {
        if ((e.getSource() & InputDevice.SOURCE_JOYSTICK) == InputDevice.SOURCE_JOYSTICK && e.getAction() == MotionEvent.ACTION_MOVE) {
            float hx = e.getAxisValue(MotionEvent.AXIS_HAT_X), hy = e.getAxisValue(MotionEvent.AXIS_HAT_Y);
            int hat = (hy < -0.5f ? 1 << UP : 0) | (hy > 0.5f ? 1 << DOWN : 0) | (hx < -0.5f ? 1 << LEFT : 0) | (hx > 0.5f ? 1 << RIGHT : 0);
            synchronized (lock) {
                lx = e.getAxisValue(MotionEvent.AXIS_X);
                ly = e.getAxisValue(MotionEvent.AXIS_Y);
                rx = e.getAxisValue(MotionEvent.AXIS_Z);
                ry = e.getAxisValue(MotionEvent.AXIS_RZ);
                // Xbox pads report triggers as LTRIGGER/RTRIGGER over USB and BRAKE/GAS over Bluetooth.
                lt = Math.max(e.getAxisValue(MotionEvent.AXIS_LTRIGGER), e.getAxisValue(MotionEvent.AXIS_BRAKE));
                rt = Math.max(e.getAxisValue(MotionEvent.AXIS_RTRIGGER), e.getAxisValue(MotionEvent.AXIS_GAS));
                latched |= hat & ~hatHeld;
                hatHeld = hat;
            }
            if (padId < 0) findPad();
            return true;
        }
        return super.dispatchGenericMotionEvent(e);
    }

    /** A real pad has a stick; this skips fingerprint readers that pose as gamepads. */
    private static boolean isPad(InputDevice d) {
        return fromPad(d.getSources()) && d.getMotionRange(MotionEvent.AXIS_X, InputDevice.SOURCE_JOYSTICK) != null;
    }

    private void findPad() {
        for (int id : InputDevice.getDeviceIds()) {
            InputDevice d = InputDevice.getDevice(id);
            if (d != null && isPad(d)) {
                String n = d.getName();
                synchronized (lock) { padId = id; padName = n == null || n.length() == 0 ? "Controller" : n; }
                return;
            }
        }
        synchronized (lock) { padId = -1; padName = ""; }
    }

    private void clearPad() {
        synchronized (lock) { lx = ly = rx = lt = rt = 0; l2 = r2 = false; keysHeld = hatHeld = latched = 0; }
    }

    @Override public void onInputDeviceAdded(int id) { findPad(); }
    @Override public void onInputDeviceChanged(int id) { findPad(); }
    @Override public void onInputDeviceRemoved(int id) {
        if (id == padId) clearPad();
        findPad();
    }

    // ---------------------------------------------------------------- called from the game

    public final class Bridge {
        /** tilt|hasTilt|lx|ly|rx|lt|rt|held|pressedSinceLastCall|name */
        @JavascriptInterface
        public String poll() {
            synchronized (lock) {
                int hit = latched;
                latched = 0;
                return tilt + "|" + (hasTilt ? 1 : 0) + "|" + lx + "|" + ly + "|" + rx + "|" + ry + "|" + Math.max(lt, l2 ? 1f : 0f) + "|"
                        + Math.max(rt, r2 ? 1f : 0f) + "|" + (keysHeld | hatHeld) + "|" + hit + "|" + padName;
            }
        }

        @JavascriptInterface
        public void buzz(int ms, int strength, boolean pad) {
            try {
                Vibrator v;
                if (pad) {
                    InputDevice d = InputDevice.getDevice(padId);
                    v = d == null ? null : d.getVibrator();
                } else {
                    v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                }
                if (v != null && v.hasVibrator()) v.vibrate(Math.max(10, Math.min(600, ms)));
            } catch (RuntimeException ignored) {
                // Rumble is a nicety; never let it stop the race.
            }
        }

        /** Hold the current landscape side during a race so tilting cannot flip the screen. */
        @JavascriptInterface
        public void lockRotation(final boolean on) {
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    // Always one of the two landscape sides. A plain "locked" keeps whatever the
                    // screen shows at that moment, which can be upright just after coming back.
                    int side = getWindowManager().getDefaultDisplay().getRotation() == android.view.Surface.ROTATION_270
                            ? ActivityInfo.SCREEN_ORIENTATION_REVERSE_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE;
                    setRequestedOrientation(on ? side : ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
                }
            });
        }

        @JavascriptInterface
        public String link() {
            synchronized (lock) { String s = link; link = ""; return s; }
        }

        /** The Play Store keeps its own copies up to date, so only direct installs look for updates. */
        @JavascriptInterface
        public boolean fromStore() {
            try {
                return "com.android.vending".equals(getPackageManager().getInstallerPackageName(getPackageName()));
            } catch (RuntimeException e) {
                return false;
            }
        }

        /** Opens the terms or privacy page in the phone's browser. */
        @JavascriptInterface
        public void open(final String url) {
            if (url == null || !url.startsWith("https://perigee.benshelock.workers.dev/")) return;
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
                    } catch (RuntimeException ignored) {
                        // No browser installed.
                    }
                }
            });
        }

        @JavascriptInterface
        public void share(final String text) {
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text);
                    startActivity(Intent.createChooser(i, "Share"));
                }
            });
        }

        // A video made from a moment, handed over in pieces and put with the phone's other films. Needs Android 10, where
        // an app may add its own files there without asking for access to anybody else's
        private java.io.OutputStream film;
        private Uri filmAt;

        @JavascriptInterface
        public boolean canVideo() { return android.os.Build.VERSION.SDK_INT >= 29; }

        @JavascriptInterface
        public synchronized boolean videoStart(String name) {
            if (!canVideo()) return false;
            drop();
            try {
                android.content.ContentValues v = new android.content.ContentValues();
                v.put("_display_name", (name == null ? "Perigee.mp4" : name.replaceAll("[^A-Za-z0-9 ._-]", "")));
                v.put("mime_type", "video/mp4");
                v.put("relative_path", "Movies/Perigee");
                v.put("is_pending", 1);
                filmAt = getContentResolver().insert(android.provider.MediaStore.Video.Media.EXTERNAL_CONTENT_URI, v);
                if (filmAt == null) return false;
                film = getContentResolver().openOutputStream(filmAt);
                return film != null;
            } catch (Exception e) { drop(); return false; }
        }

        @JavascriptInterface
        public synchronized boolean videoPart(String b64) {
            if (film == null || b64 == null) return false;
            try { film.write(android.util.Base64.decode(b64, android.util.Base64.DEFAULT)); return true; } catch (Exception e) { drop(); return false; }
        }

        @JavascriptInterface
        public synchronized boolean videoEnd(boolean share) {
            if (film == null) return false;
            final Uri at = filmAt;
            try {
                film.close();
                film = null;
                android.content.ContentValues v = new android.content.ContentValues();
                v.put("is_pending", 0);
                getContentResolver().update(at, v, null, null);
                filmAt = null;
            } catch (Exception e) { drop(); return false; }
            if (share) runOnUiThread(new Runnable() {
                @Override public void run() {
                    try {
                        Intent i = new Intent(Intent.ACTION_SEND).setType("video/mp4").putExtra(Intent.EXTRA_STREAM, at);
                        i.setClipData(android.content.ClipData.newRawUri("", at));
                        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        startActivity(Intent.createChooser(i, "Share your video").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
                    } catch (Exception ignored) { }
                }
            });
            return true;
        }

        // an unfinished one is thrown away
        private void drop() {
            try { if (film != null) film.close(); } catch (Exception ignored) { }
            film = null;
            try { if (filmAt != null) getContentResolver().delete(filmAt, null, null); } catch (Exception ignored) { }
            filmAt = null;
        }

        @JavascriptInterface
        public void quit() {
            runOnUiThread(new Runnable() { @Override public void run() { finish(); } });
        }
    }
}
