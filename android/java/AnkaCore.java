package org.antiochrising.bilimkivilcimi;

import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.os.Build;
import android.widget.RemoteViews;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import java.util.Calendar;
import java.util.TimeZone;

/* Anka'nın uygulama dışındaki hâli: seri durumu, ana ekran widget'ı, hatırlatma bildirimleri ve
   girilmeyen gün sayısına göre değişen Anka simgesi. Uygulama her açılışta durumu sync() ile buraya yazar. */
public final class AnkaCore {
  static final String P = "anka";
  static final String CH = "hatirlatma";
  static final String A_REMIND = "org.antiochrising.bilimkivilcimi.REMIND";
  static final String A_TICK = "org.antiochrising.bilimkivilcimi.TICK";
  static final long DAY = 86400000L;

  static SharedPreferences sp(Context c) { return c.getSharedPreferences(P, Context.MODE_PRIVATE); }

  /* "YYYY-AA-GG" -> gün numarası (saat diliminden bağımsız) */
  static long dayNum(String k) {
    if (k == null || k.length() < 10) return -1;
    try {
      Calendar u = Calendar.getInstance(TimeZone.getTimeZone("UTC"));
      u.clear();
      u.set(Integer.parseInt(k.substring(0, 4)), Integer.parseInt(k.substring(5, 7)) - 1, Integer.parseInt(k.substring(8, 10)));
      return u.getTimeInMillis() / DAY;
    } catch (Exception e) { return -1; }
  }
  static long todayNum() {
    Calendar c = Calendar.getInstance();
    Calendar u = Calendar.getInstance(TimeZone.getTimeZone("UTC"));
    u.clear();
    u.set(c.get(Calendar.YEAR), c.get(Calendar.MONTH), c.get(Calendar.DAY_OF_MONTH));
    return u.getTimeInMillis() / DAY;
  }
  /* bugünden n gün sonra, yerel saatle h:m */
  static long at(int n, int h, int m) {
    Calendar c = Calendar.getInstance();
    c.add(Calendar.DAY_OF_YEAR, n);
    c.set(Calendar.HOUR_OF_DAY, h); c.set(Calendar.MINUTE, m); c.set(Calendar.SECOND, 0); c.set(Calendar.MILLISECOND, 0);
    return c.getTimeInMillis();
  }

  static int streak(Context c) { return sp(c).getInt("streak", 0); }
  static long lastN(Context c) { return dayNum(sp(c).getString("last", "")); }
  static boolean doneToday(Context c) { return lastN(c) == todayNum(); }
  /* Seri, son dersten sonraki gün (ve seri koruyucuların kurtardığı günler) boş geçince biter */
  static boolean dead(Context c) {
    long l = lastN(c);
    return streak(c) > 0 && l >= 0 && todayNum() >= l + 2 + sp(c).getInt("freeze", 0);
  }
  static boolean lastChance(Context c) {
    long l = lastN(c);
    return streak(c) > 0 && l >= 0 && !dead(c) && todayNum() == l + 1 + sp(c).getInt("freeze", 0);
  }

  /* Her şeyi güncelle: simge, widget, alarmlar */
  static void refresh(Context c) { refresh(c, true); }
  static void refresh(Context c, boolean iconOk) {
    if (iconOk) setIcon(c, iconStage(c));
    updateWidgets(c);
    schedule(c);
  }

  /* ---------- Simge ----------
     Duolingo gibi: uygulamaya girilmeyen her gün Anka'nın yüzü değişir.
     0 mutlu (bugün/dün girdi), 1 meraklı, 2 uykulu, 3 üzgün, 4-6 ağlıyor, 7+ bayıldı.
     Her hâl manifestte ayrı bir activity-alias (patch-manifest.js); aynı anda yalnızca biri açık. */
  static final String[] ICONS = { "AnkaAlive", "AnkaMerakli", "AnkaUykulu", "AnkaUzgun", "AnkaAgliyor", "AnkaDead" };
  static int iconStage(Context c) {
    int t = sp(c).getInt("iconTest", -1);
    if (t >= 0 && t < ICONS.length) return t;
    long seen = Math.max(sp(c).getLong("seen", -1), lastN(c));
    if (seen < 0) return 0;
    long away = todayNum() - seen;
    return away <= 1 ? (away <= 0 ? 0 : 1) : away == 2 ? 2 : away == 3 ? 3 : away <= 6 ? 4 : 5;
  }
  static boolean isOn(PackageManager pm, ComponentName cn, boolean def) {
    int st = pm.getComponentEnabledSetting(cn);
    if (st == PackageManager.COMPONENT_ENABLED_STATE_ENABLED) return true;
    if (st == PackageManager.COMPONENT_ENABLED_STATE_DEFAULT) return def;
    return false;
  }
  static void setIcon(Context c, int stage) {
    try {
      PackageManager pm = c.getPackageManager();
      /* Paket adı (deneme sürümünde ...test) ile sınıf adı farklı olabilir: sınıf adı hep kodun paketinden gelir */
      String pkg = c.getPackageName(), cls = AnkaCore.class.getPackage().getName();
      ComponentName[] cn = new ComponentName[ICONS.length];
      boolean ok = true;
      for (int i = 0; i < ICONS.length; i++) {
        cn[i] = new ComponentName(pkg, cls + "." + ICONS[i]);
        if (isOn(pm, cn[i], i == 0) != (i == stage)) ok = false;
      }
      if (ok) return;
      /* Önce yenisini aç, sonra ötekileri kapat: uygulamanın simgesiz kaldığı bir an olmasın */
      pm.setComponentEnabledSetting(cn[stage], PackageManager.COMPONENT_ENABLED_STATE_ENABLED, PackageManager.DONT_KILL_APP);
      for (int i = 0; i < ICONS.length; i++)
        if (i != stage && isOn(pm, cn[i], i == 0))
          pm.setComponentEnabledSetting(cn[i], PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
    } catch (Exception e) { }
  }

  /* ---------- Widget ----------
     Duolingo gibi canlı: seri günlerinde her gün başka bir Anka (konfeti, kalp, gözlük, kep...), dönüm noktalarında taç.
     Uygulamaya girilmedikçe Anka garipleşir: uyuyakalır, üzülür, ağlar, tozlanır, örümcek ağı kaplar, en sonunda bayılır.
     Akşam 20'den sonra ders yapılmadıysa telaşlanır. */
  static final Class<?>[] WIDGETS = { AnkaWidget.class, AnkaWidgetWide.class, AnkaWidgetSmall.class, AnkaWidgetWeek.class };
  // Match the provider XML minimum sizes on both old and new Android launchers.
  static final int WIDE_MIN_DP = 110, SQUARE_MIN_DP = 110, WEEK_MIN_W_DP = 240, WEEK_MIN_H_DP = 100;
  static final int[] LAYOUTS = { R.layout.anka_widget, R.layout.anka_widget_wide, R.layout.anka_widget_small, R.layout.anka_widget_week };

  /* Widget'ın o günkü görünüşü */
  static final class Look { int img, bg, ink = 0xFFFFFFFF, num; boolean flame; String sub; }
  static final int[] MILESTONES = { 3, 7, 14, 30, 50, 75, 100, 150, 200, 365, 500, 1000 };

  static long away(Context c) {
    long base = Math.max(lastN(c), sp(c).getLong("seen", -1));
    return base < 0 ? -1 : todayNum() - base;
  }
  static Look look(Context c) {
    Look L = new Look();
    int s = streak(c);
    long away = away(c), day = todayNum();
    int hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
    long edition = day + (hour >= 17 ? 2 : hour >= 12 ? 1 : 0);
    L.num = dead(c) ? 0 : s;
    if (doneToday(c)) {
      L.flame = true;
      boolean ms = false;
      for (int m : MILESTONES) if (s == m) ms = true;
      if (ms) { L.img = R.drawable.anka_scene_trophy; L.bg = R.drawable.w_bg_gold; L.sub = s + " gün! Efsane!"; L.ink = 0xFFFFFFFF; return L; }
      int[] im = { R.drawable.anka_scene_flight, R.drawable.anka_scene_dance, R.drawable.anka_scene_space, R.drawable.anka_scene_lab, R.drawable.anka_scene_treasure, R.drawable.anka_scene_scope };
      int[] bg = { R.drawable.w_bg_done, R.drawable.w_bg_d2, R.drawable.w_bg_d3, R.drawable.w_bg_d1, R.drawable.w_bg_d4, R.drawable.w_bg_d5 };
      String[] sb = { "Göğe yükseldin!", "Dans zamanı!", "Yıldızlar senin!", "Deney tamam!", "Kıvılcım hazinen!", "Yeni keşifler!" };
      int i = (int) (edition % im.length);
      L.img = im[i]; L.bg = bg[i]; L.sub = sb[i];
      return L;
    }
    if (dead(c) && away >= 0 && away <= 1) { L.img = R.drawable.anka_w_sad; L.bg = R.drawable.w_bg_wait; L.sub = "Yeni seri başlat!"; return L; }
    if (away < 0 || (s == 0 && away <= 1)) {
      boolean a = day % 2 == 0;
      L.img = a ? R.drawable.anka_scene_book : R.drawable.anka_scene_flight; L.bg = R.drawable.w_bg_new;
      L.sub = a ? "Hadi başlayalım!" : "Merhaba!"; L.ink = 0xFFFFFFFF;
      return L;
    }
    if (away <= 1) {
      if (hour >= 20) { L.img = R.drawable.anka_scene_moon; L.bg = R.drawable.w_bg_a2; L.sub = "Seriyi koruyalım!"; return L; }
      int[] im = { R.drawable.anka_scene_book, R.drawable.anka_scene_clock, R.drawable.anka_scene_scope };
      String[] sb = { "Ders zamanı!", "Anka bekliyor!", "Hadi 5 dakika!" };
      int i = (int) (edition % im.length);
      L.img = im[i]; L.bg = R.drawable.w_bg_wait; L.sub = sb[i];
      return L;
    }
    if (away == 2) { L.img = R.drawable.anka_scene_cozy; L.bg = R.drawable.w_bg_a2; L.sub = "Anka uyuyakaldı"; }
    else if (away == 3) { L.img = R.drawable.anka_w_a_sad; L.bg = R.drawable.w_bg_a3; L.sub = "Yeniden başlayalım"; }
    else if (away == 4) { L.img = R.drawable.anka_w_a_cry; L.bg = R.drawable.w_bg_a4; L.sub = "Birlikte keşfedelim"; }
    else if (away == 5) { L.img = R.drawable.anka_w_a_weird; L.bg = R.drawable.w_bg_a5; L.sub = "Hazır olduğunda gel"; }
    else if (away == 6) { L.img = R.drawable.anka_w_a_lost; L.bg = R.drawable.w_bg_a6; L.sub = "Yeni bir başlangıç"; }
    else { L.img = R.drawable.anka_w_dead; L.bg = R.drawable.w_bg_dead; L.sub = "Anka’yı uyandıralım"; }
    return L;
  }

  static void updateWidgets(Context c) {
    AppWidgetManager wm = AppWidgetManager.getInstance(c);
    Look L = look(c);
    for (int k = 0; k < WIDGETS.length; k++) {
      try {
        int[] ids = wm.getAppWidgetIds(new ComponentName(c, WIDGETS[k]));
        if (ids == null) continue;
        for (int id : ids) {
          RemoteViews rv;
          if (Build.VERSION.SDK_INT >= 31) {
            /* Android 12+: telefon, widget'ın o anki boyutuna en uygun düzeni kendisi seçer (büyütüp küçültünce de) */
            java.util.Map<android.util.SizeF, RemoteViews> m = new java.util.HashMap<>();
            m.put(new android.util.SizeF(40f, 40f), build(c, 2, L));
            m.put(new android.util.SizeF(WIDE_MIN_DP, 40f), build(c, 1, L));
            m.put(new android.util.SizeF(SQUARE_MIN_DP, SQUARE_MIN_DP), build(c, 0, L));
            if (k == 3) m.put(new android.util.SizeF(WEEK_MIN_W_DP, WEEK_MIN_H_DP), buildWeek(c, L));
            rv = new RemoteViews(m);
          } else {
            /* Eski Android: boyuta bakıp düzeni biz seçeriz */
            android.os.Bundle o = wm.getAppWidgetOptions(id);
            int w = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0), h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 0);
            int lay = w == 0 ? k : (k == 3 && w >= WEEK_MIN_W_DP && h >= WEEK_MIN_H_DP ? 3 : h >= SQUARE_MIN_DP && w >= SQUARE_MIN_DP ? 0 : w >= WIDE_MIN_DP ? 1 : 2);
            rv = lay == 3 ? buildWeek(c, L) : build(c, lay, L);
          }
          wm.updateAppWidget(id, rv);
        }
      } catch (Exception e) { }
    }
  }


  /* Launcher can't reliably resolve app fonts for remote TextViews.
     Render the existing Zilla Slab font to small bitmaps, and retain accessible text. */
  static Typeface wFont;
  static Typeface font(Context c) {
    if (wFont == null) {
      try { wFont = androidx.core.content.res.ResourcesCompat.getFont(c, R.font.zilla_slab_bold); } catch (Exception e) { }
      if (wFont == null) wFont = Typeface.DEFAULT_BOLD;
    }
    return wFont;
  }
  static Bitmap textBmp(Context c, String t, float sp, int color) {
    android.util.DisplayMetrics dm = c.getResources().getDisplayMetrics();
    Paint p = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.SUBPIXEL_TEXT_FLAG);
    p.setTypeface(font(c)); p.setTextSize(sp * dm.scaledDensity); p.setColor(color);
    Paint.FontMetrics fm = p.getFontMetrics();
    int w = Math.max(1, (int) Math.ceil(p.measureText(t)) + 2), h = Math.max(1, (int) Math.ceil(fm.descent - fm.ascent) + 2);
    Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888); b.setDensity(dm.densityDpi);
    new Canvas(b).drawText(t, 1, -fm.ascent + 1, p);
    return b;
  }
  static void txt(RemoteViews rv, Context c, int id, String t, float sp, int color) {
    rv.setImageViewBitmap(id, textBmp(c, t, sp, color));
    rv.setContentDescription(id, t);
  }
  /* A close-up crops the lower body, not the face. Anka peeks out of the card. */
  static Bitmap scene(Context c, int resource) {
    Bitmap b = BitmapFactory.decodeResource(c.getResources(), resource);
    return Bitmap.createBitmap(b, 0, 0, b.getWidth(), Math.max(1, (int)(b.getHeight() * .69f)));
  }
  static RemoteViews build(Context c, int k, Look L) {
    RemoteViews rv = new RemoteViews(c.getPackageName(), LAYOUTS[k]);
    if (k == 0 && !c.getResources().getResourceEntryName(L.img).startsWith("anka_scene_")) rv.setImageViewBitmap(R.id.w_img, scene(c, L.img)); else rv.setImageViewResource(R.id.w_img, L.img);
    rv.setImageViewResource(R.id.w_flame, L.flame ? R.drawable.w_flame_scene_on : R.drawable.w_flame_scene_off);
    rv.setInt(R.id.w_root, "setBackgroundResource", L.bg);
    txt(rv, c, R.id.w_num, k == 2 && L.num > 99 ? "99+" : String.valueOf(L.num), k == 2 ? 13 : k == 0 ? 26 : 22, 0xFFFFF1B3);
    rv.setContentDescription(R.id.w_num, L.num + " günlük seri");
    if (k != 2) txt(rv, c, R.id.w_sub, L.sub, 13, L.ink);
    rv.setContentDescription(R.id.w_root, L.num + " günlük seri. " + L.sub + " BilimKıvılcımı'nı aç.");
    rv.setOnClickPendingIntent(R.id.w_root, openApp(c, 10 + k));
    return rv;
  }

  /* 4x2 "Seri haftası": Anka, seri ve bu haftanın 7 günü (ders yapılan günlerde alev) */
  static final int[] W_DOT = { R.id.w_d0, R.id.w_d1, R.id.w_d2, R.id.w_d3, R.id.w_d4, R.id.w_d5, R.id.w_d6 };
  static final int[] W_LET = { R.id.w_l0, R.id.w_l1, R.id.w_l2, R.id.w_l3, R.id.w_l4, R.id.w_l5, R.id.w_l6 };
  static RemoteViews buildWeek(Context c, Look L) {
    RemoteViews rv = new RemoteViews(c.getPackageName(), R.layout.anka_widget_week);
    rv.setImageViewResource(R.id.w_img, L.img);
    rv.setImageViewResource(R.id.w_flame, L.flame ? R.drawable.w_flame_scene_on : R.drawable.w_flame_scene_off);
    txt(rv, c, R.id.w_num, String.valueOf(L.num), 28, 0xFFFFF1B3);
    rv.setContentDescription(R.id.w_num, L.num + " günlük seri");
    txt(rv, c, R.id.w_unit, "günlük seri", 12, 0xFFFFFFFF);
    txt(rv, c, R.id.w_sub, L.sub, 13, L.ink);
    rv.setInt(R.id.w_root, "setBackgroundResource", L.bg);
    long today = todayNum(), last = lastN(c);
    int s = streak(c);
    int dow = Calendar.getInstance().get(Calendar.DAY_OF_WEEK); /* Pazar 1 ... Cumartesi 7 */
    long mon = today - ((dow + 5) % 7);
    for (int i = 0; i < 7; i++) {
      long d = mon + i;
      boolean done = s > 0 && last >= 0 && d <= last && d > last - s;
      int res = done ? R.drawable.w_check_day : d == today ? R.drawable.w_todo_day : d > today ? R.drawable.w_future_day : R.drawable.w_missed_day;
      rv.setImageViewResource(W_DOT[i], res);
      txt(rv, c, W_LET[i], "PSÇPCCP".substring(i, i + 1), 11, L.ink);
      rv.setContentDescription(W_DOT[i], new String[]{"Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi","Pazar"}[i] + (done ? ": tamamlandı" : d == today ? ": bugün" : d > today ? ": henüz gelmedi" : ": tamamlanmadı"));
    }
    rv.setContentDescription(R.id.w_root, L.num + " günlük seri. " + L.sub + " BilimKıvılcımı'nı aç.");
    rv.setOnClickPendingIntent(R.id.w_root, openApp(c, 13));
    return rv;
  }

  /* Ayarlar'dan "ana ekrana ekle" (Android 8+, başlatıcı destekliyorsa) */
  static boolean pinWidget(Context c, int k) {
    try {
      if (Build.VERSION.SDK_INT < 26) return false;
      AppWidgetManager wm = c.getSystemService(AppWidgetManager.class);
      if (wm == null || !wm.isRequestPinAppWidgetSupported()) return false;
      return wm.requestPinAppWidget(new ComponentName(c, WIDGETS[Math.max(0, Math.min(WIDGETS.length - 1, k))]), null, null);
    } catch (Exception e) { return false; }
  }

  static PendingIntent openApp(Context c, int code) {
    Intent i = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
    if (i == null) i = new Intent(c, MainActivity.class);
    i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
    return PendingIntent.getActivity(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }

  /* ---------- Alarmlar ---------- */
  static PendingIntent alarmPi(Context c, String action, int code) {
    Intent i = new Intent(c, AnkaReceiver.class).setAction(action);
    return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }
  static void schedule(Context c) {
    AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
    if (am == null) return;
    long now = System.currentTimeMillis();
    /* Gece yarısı: widget'ı tazele, seri bittiyse simgeyi değiştir */
    /* Akşam 20:00'de de: ders yapılmadıysa widget'taki Anka telaşlansın */
    long eve = at(0, 20, 0) + 5000;
    long nextTick = eve > now ? eve : at(1, 0, 0) + 20000;
    try {
      AppWidgetManager wm = AppWidgetManager.getInstance(c);
      boolean installed = false;
      for (Class<?> kind : WIDGETS) if (wm.getAppWidgetIds(new ComponentName(c, kind)).length > 0) { installed = true; break; }
      if (installed) for (int hour : new int[]{12, 17}) {
        long t = at(0, hour, 0) + 5000;
        if (t > now && t < nextTick) nextTick = t;
      }
    } catch (Exception ignored) {}
    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, nextTick, alarmPi(c, A_TICK, 2));
    PendingIntent rp = alarmPi(c, A_REMIND, 1);
    long next = nextReminder(c, now);
    if (next > 0) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, next, rp); else am.cancel(rp);
  }
  /* Bir sonraki hatırlatma: her gün seçilen saatte, serinin son günü ayrıca 21:30'da.
     Ders yapılmayan 4 günden sonra hatırlatmayı bırakır. */
  static long nextReminder(Context c, long now) {
    SharedPreferences p = sp(c);
    if (!p.getBoolean("on", true)) return 0;
    int h = p.getInt("hour", 19), m = p.getInt("min", 0);
    long base = Math.max(lastN(c), p.getLong("seen", -1)), today = todayNum();
    for (int n = 0; n <= 5; n++) {
      long d = today + n;
      if (base >= 0 && d > base + 4) break;
      if (d == lastN(c)) continue;
      long t1 = at(n, h, m);
      if (t1 > now) return t1;
      long t2 = at(n, 21, 30);
      if (h < 21 && t2 > now && streak(c) > 0 && d == lastN(c) + 1 + p.getInt("freeze", 0)) return t2;
    }
    return 0;
  }

  /* ---------- Bildirimler ---------- */
  static void channel(Context c) {
    if (Build.VERSION.SDK_INT < 26) return;
    NotificationManager nm = c.getSystemService(NotificationManager.class);
    if (nm == null || nm.getNotificationChannel(CH) != null) return;
    NotificationChannel ch = new NotificationChannel(CH, "Günlük hatırlatma", NotificationManager.IMPORTANCE_DEFAULT);
    ch.setDescription("Anka günlük dersini ve serini hatırlatır");
    nm.createNotificationChannel(ch);
  }
  static void notify(Context c, int id, String title, String text, int img) {
    try {
      channel(c);
      NotificationCompat.Builder b = new NotificationCompat.Builder(c, CH)
          .setSmallIcon(R.drawable.ic_stat_anka)
          .setColor(0xFFD9822B)
          .setContentTitle(title)
          .setContentText(text)
          .setStyle(new NotificationCompat.BigTextStyle().bigText(text))
          .setLargeIcon(BitmapFactory.decodeResource(c.getResources(), img))
          .setContentIntent(openApp(c, 11))
          .setAutoCancel(true)
          .setPriority(NotificationCompat.PRIORITY_DEFAULT);
      NotificationManagerCompat.from(c).notify(id, b.build());
    } catch (SecurityException e) { } catch (Exception e) { }
  }
  static String nm(Context c) { String n = sp(c).getString("name", ""); return n == null ? "" : n.trim(); }

  /* Hatırlatma zamanı geldi: bugün ders yapılmadıysa uygun mesajı gönder */
  static void remind(Context c) {
    if (doneToday(c) || !sp(c).getBoolean("on", true)) return;
    int s = streak(c);
    String n = nm(c);
    long base = Math.max(lastN(c), sp(c).getLong("seen", -1));
    long away = base >= 0 ? todayNum() - base : 0;
    Calendar now = Calendar.getInstance();
    boolean late = now.get(Calendar.HOUR_OF_DAY) >= 21;
    if (dead(c)) return;
    if (lastChance(c) && late) {
      notify(c, 1, "Serin bitmek üzere! 🔥", s + " günlük serin gece yarısı sönecek. Anka çok üzülecek… Hemen bir ders yap!", R.drawable.anka_w_sad);
      return;
    }
    String[][] msgs;
    if (away <= 1) msgs = new String[][] {
        { "Anka seni bekliyor!", (n.isEmpty() ? "" : n + ", ") + "bugünkü dersin sadece 5 dakika. Hadi kıvılcımı yakalım! ✨" },
        { "Bugün ne öğreniyoruz?", "Anka yeni bir şey öğrenmek istiyor. Sen de gelsene!" },
        { s > 0 ? s + " günlük seri! 🔥" : "Kıvılcım zamanı! ⚡", s > 0 ? "Serini bir gün daha uzatmak için kısa bir ders yeter." : "Bir ders yap, ilk serini başlat!" } };
    else if (away == 2) msgs = new String[][] { { "Anka seni özledi 🪶", "Yuvada seni bekliyor. Kısa bir ders yapıp onu sevindirir misin?" } };
    else if (away == 3) msgs = new String[][] { { "Anka biraz üzgün…", "Birlikte öğrendiğimiz günleri hatırlıyor musun? Bir ders yeter." } };
    else msgs = new String[][] { { "Bu hatırlatmalar işe yaramıyor gibi 😔", "Anka artık hatırlatmayı bırakacak. Ama ne zaman istersen burada seni bekliyor." } };
    String[] m = msgs[(int) (todayNum() % msgs.length)];
    notify(c, 1, m[0], m[1], away >= 2 ? R.drawable.anka_w_sad : R.drawable.anka_w_happy);
  }

  /* Gece yarısı: seri bittiyse Anka bayılır */
  static void tick(Context c) {
    SharedPreferences p = sp(c);
    if (dead(c) && !p.getBoolean("deadSaid", false)) {
      p.edit().putBoolean("deadSaid", true).apply();
      if (p.getBoolean("on", true))
        notify(c, 2, "Serin bitti 😢", streak(c) + " günlük serin bitti, Anka çok üzgün. Bir ders yap, yeni seri başlat!", R.drawable.anka_w_sad);
    }
  }
}
