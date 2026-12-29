package net.zerix.bedrock;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.Switch;
import android.widget.TextView;
import android.widget.Toast;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class MainActivity extends Activity {
    private static final int BG = Color.rgb(12, 17, 15);
    private static final int PANEL = Color.rgb(25, 34, 29);
    private static final int RED = Color.rgb(222, 54, 65);
    private static final int GREEN = Color.rgb(91, 220, 139);
    private static final int MUTED = Color.rgb(160, 177, 166);
    private LinearLayout content;
    private SharedPreferences prefs;
    private List<GameEntry> games = new ArrayList<>();

    static class GameEntry {
        String label, packageName, version;
        GameEntry(String l, String p, String v) { label=l; packageName=p; version=v; }
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        prefs = getSharedPreferences("zerix_settings", MODE_PRIVATE);
        getWindow().setStatusBarColor(BG);
        getWindow().setNavigationBarColor(BG);
        getWindow().getDecorView().setSystemUiVisibility(0);
        scanGames(false); // scan installed Minecraft packages as soon as the app opens
        showHome();
    }

    private int dp(float v) { return (int)(v * getResources().getDisplayMetrics().density + 0.5f); }

    private GradientDrawable shape(int color, int stroke, int radius) {
        GradientDrawable d = new GradientDrawable();
        d.setColor(color); d.setCornerRadius(dp(radius));
        if (stroke != 0) d.setStroke(dp(1), stroke);
        return d;
    }

    private TextView text(String value, int size, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setText(value); t.setTextSize(size); t.setTextColor(color);
        if (bold) t.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        return t;
    }

    private LinearLayout column() {
        LinearLayout l = new LinearLayout(this);
        l.setOrientation(LinearLayout.VERTICAL);
        return l;
    }

    private LinearLayout row() {
        LinearLayout l = new LinearLayout(this);
        l.setOrientation(LinearLayout.HORIZONTAL);
        l.setGravity(Gravity.CENTER_VERTICAL);
        return l;
    }

    private void base(String subtitle) {
        ScrollView scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        LinearLayout page = column();
        page.setPadding(dp(20), dp(18), dp(20), dp(24));
        page.setBackgroundColor(BG);
        scroll.addView(page);
        LinearLayout header = row();
        TextView brand = text("ZERIX", 29, Color.WHITE, true);
        TextView bedrock = text("  BEDROCK", 12, GREEN, true);
        header.addView(brand); header.addView(bedrock);
        page.addView(header);
        TextView sub = text(subtitle, 12, MUTED, false);
        LinearLayout.LayoutParams sp = new LinearLayout.LayoutParams(-1, -2);
        sp.topMargin = dp(4); sp.bottomMargin = dp(18);
        page.addView(sub, sp);
        content = page;
        setContentView(scroll);
    }

    private TextView heading(String s) {
        TextView t = text(s, 18, Color.WHITE, true);
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-1, -2);
        p.topMargin = dp(18); p.bottomMargin = dp(10);
        content.addView(t, p);
        return t;
    }

    private void card(View v) {
        v.setBackground(shape(PANEL, Color.rgb(43,58,49), 16));
        v.setPadding(dp(15), dp(14), dp(15), dp(14));
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-1, -2);
        p.bottomMargin = dp(10);
        content.addView(v, p);
    }

    private Button button(String label, boolean primary, Runnable action) {
        Button b = new Button(this);
        b.setText(label); b.setAllCaps(false); b.setTextSize(14);
        b.setTextColor(primary ? Color.WHITE : GREEN);
        b.setBackground(shape(primary ? RED : PANEL, primary ? 0 : GREEN, 13));
        b.setOnClickListener(v -> action.run());
        return b;
    }

    private void nav() {
        LinearLayout r = row();
        r.setGravity(Gravity.CENTER);
        String[] names = {"HOME", "GAMES", "EDIT HUD", "SETTINGS"};
        Runnable[] actions = {this::showHome, this::showGames, this::showHud, this::showSettings};
        for (int i=0;i<names.length;i++) {
            final int index=i;
            Button b = new Button(this);
            b.setText(names[i]); b.setTextSize(9); b.setAllCaps(false);
            b.setTextColor(GREEN); b.setPadding(dp(3), dp(8), dp(3), dp(8));
            b.setBackgroundColor(Color.TRANSPARENT);
            b.setOnClickListener(v -> actions[index].run());
            r.addView(b, new LinearLayout.LayoutParams(0, dp(46), 1));
        }
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-1, -2);
        p.topMargin=dp(12); content.addView(r,p);
    }

    private void showHome() {
        base("MINECRAFT BEDROCK COMPANION  •  ANDROID");
        LinearLayout hero = column();
        hero.setBackground(shape(Color.rgb(30, 43, 35), GREEN, 18));
        hero.setPadding(dp(18),dp(20),dp(18),dp(18));
        hero.addView(text("YOUR GAME. YOUR ZERIX.",18,Color.WHITE,true));
        TextView desc=text("Startup scan: "+games.size()+" supported Minecraft Bedrock 1.20+ app(s) found. Scan again or open a detected game.",13,MUTED,false);
        LinearLayout.LayoutParams dp1=new LinearLayout.LayoutParams(-1,-2); dp1.topMargin=dp(8);
        hero.addView(desc,dp1);
        Button scan=button("SCAN INSTALLED MINECRAFT",true,()->scanGames(true));
        LinearLayout.LayoutParams bp=new LinearLayout.LayoutParams(-1,dp(52)); bp.topMargin=dp(18);
        hero.addView(scan,bp); card(hero);
        heading("ZERIX MODULES");
        String[] modules={"Mini Keyboard","CPS Counter","FPS Display","Ping Display","WSAD + LMB/RMB","Crosshair","Brightness settings","Motion Blur settings"};
        for(String m:modules) {
            LinearLayout r=row();
            TextView name=text(m,14,Color.WHITE,true);
            r.addView(name,new LinearLayout.LayoutParams(0,-2,1));
            r.addView(text("CONFIGURABLE",9,GREEN,true));
            card(r);
        }
        TextView note=text("Note: this APK is a companion/launcher. In-game HUD injection and live FPS/Ping/CPS require game-side integration; these controls currently store your ZERIX preferences.",11,MUTED,false);
        note.setPadding(dp(4),dp(8),dp(4),dp(8)); content.addView(note);
        nav();
    }

    private void scanGames(boolean showToast) {
        games.clear();
        PackageManager pm=getPackageManager();
        try {
            List<ApplicationInfo> apps=pm.getInstalledApplications(PackageManager.GET_META_DATA);
            for(ApplicationInfo ai:apps) {
                String pkg=ai.packageName==null?"":ai.packageName.toLowerCase(Locale.ROOT);
                String label=String.valueOf(pm.getApplicationLabel(ai));
                String low=label.toLowerCase(Locale.ROOT);
                if (!(pkg.equals("com.mojang.minecraftpe") || low.contains("minecraft") || pkg.contains("minecraft"))) continue;
                String version="";
                try {
                    PackageInfo pi=pm.getPackageInfo(ai.packageName,0);
                    version=pi.versionName==null?"":pi.versionName;
                } catch(Exception ignored) {}
                if (isSupported(version)) games.add(new GameEntry(label,ai.packageName,version));
            }
        } catch(SecurityException e) {
            Toast.makeText(this,"Android did not allow app scanning.",Toast.LENGTH_LONG).show();
        }
        Collections.sort(games, Comparator.comparing(g -> g.label.toLowerCase(Locale.ROOT)));
        if(showToast) Toast.makeText(this, games.size()+" supported Minecraft app(s) found",Toast.LENGTH_SHORT).show();
        showGames();
    }

    private boolean isSupported(String version) {
        Matcher m=Pattern.compile("(\\d+)\\.(\\d+)").matcher(version);
        if(!m.find()) return false;
        try {
            int major=Integer.parseInt(m.group(1)), minor=Integer.parseInt(m.group(2));
            return major>1 || (major==1 && minor>=20);
        } catch(Exception e) { return false; }
    }

    private void showGames() {
        base("INSTALLED GAMES  •  BEDROCK 1.20+");
        Button rescan=button("RESCAN",true,()->scanGames(true));
        content.addView(rescan,new LinearLayout.LayoutParams(-1,dp(48)));
        heading("DETECTED MINECRAFT");
        if(games.isEmpty()) {
            LinearLayout empty=column();
            empty.addView(text("No supported game found",16,Color.WHITE,true));
            TextView msg=text("Install Minecraft Bedrock 1.20 or newer, then scan again. Android only lists apps visible to this launcher.",12,MUTED,false);
            LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,-2); p.topMargin=dp(8); empty.addView(msg,p);
            card(empty);
        } else {
            for(GameEntry game:games) {
                LinearLayout item=column();
                item.addView(text(game.label,16,Color.WHITE,true));
                TextView meta=text("Version "+game.version+"  •  "+game.packageName,10,MUTED,false);
                LinearLayout.LayoutParams mp=new LinearLayout.LayoutParams(-1,-2); mp.topMargin=dp(5); item.addView(meta,mp);
                Button launch=button("OPEN MINECRAFT",true,()->launchGame(game.packageName));
                LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(-1,dp(46)); lp.topMargin=dp(12); item.addView(launch,lp);
                card(item);
            }
        }
        nav();
    }

    private void launchGame(String pkg) {
        try {
            Intent i=getPackageManager().getLaunchIntentForPackage(pkg);
            if(i==null) { Toast.makeText(this,"This app has no launch screen.",Toast.LENGTH_SHORT).show(); return; }
            startActivity(i);
        } catch(Exception e) {
            Toast.makeText(this,"Could not open Minecraft: "+e.getMessage(),Toast.LENGTH_LONG).show();
        }
    }

    private void addToggle(String title, String key, boolean def, String detail) {
        LinearLayout item=column();
        LinearLayout r=row();
        TextView label=text(title,14,Color.WHITE,true);
        r.addView(label,new LinearLayout.LayoutParams(0,-2,1));
        Switch sw=new Switch(this); sw.setChecked(prefs.getBoolean(key,def));
        sw.setOnCheckedChangeListener((b,checked)->prefs.edit().putBoolean(key,checked).apply());
        r.addView(sw);
        item.addView(r);
        TextView d=text(detail,11,MUTED,false);
        LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,-2); p.topMargin=dp(5); item.addView(d,p);
        card(item);
    }

    private void showHud() {
        base("EDIT HUD  •  ZERIX DISPLAY PREFERENCES");
        heading("HUD ELEMENTS");
        addToggle("Mini Keyboard","hud_keyboard",true,"WSAD key layout preference");
        addToggle("CPS Counter","hud_cps",true,"Click counter preference");
        addToggle("FPS Display","hud_fps",true,"Frame-rate display preference");
        addToggle("Ping Display","hud_ping",true,"Network latency preference");
        addToggle("WSAD + LMB/RMB","hud_mouse",true,"Keyboard and mouse visual preference");
        addToggle("Crosshair","hud_crosshair",true,"Crosshair appearance preference");
        TextView info=text("These switches save your layout preferences inside ZERIX. They do not draw over Minecraft yet.",11,MUTED,false);
        content.addView(info); nav();
    }

    private void showSettings() {
        base("SETTINGS  •  SAVED ON THIS DEVICE");
        heading("VISUAL SETTINGS");
        addToggle("Brightness helper","setting_brightness",false,"Opens as a preference; Minecraft controls actual world brightness.");
        addToggle("Motion Blur","setting_blur",false,"Preference only. True motion blur needs supported game rendering integration.");
        addToggle("Red + Green theme","setting_theme",true,"ZERIX primary red and secondary green.");
        heading("APP");
        LinearLayout info=column();
        info.addView(text("ZERIX BEDROCK  V1.0.0",14,Color.WHITE,true));
        TextView t=text("Android launcher • Minecraft Bedrock 1.20+ • No game files are modified.",11,MUTED,false);
        LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,-2);p.topMargin=dp(7);info.addView(t,p);
        card(info); nav();
    }
}
