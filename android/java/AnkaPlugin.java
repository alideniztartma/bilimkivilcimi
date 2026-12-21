package org.antiochrising.bilimkivilcimi;

import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/* Uygulama (JavaScript) ile Anka'nın telefon tarafı arasındaki köprü */
@CapacitorPlugin(name = "Anka", permissions = { @Permission(strings = { "android.permission.POST_NOTIFICATIONS" }, alias = "notif") })
public class AnkaPlugin extends Plugin {
  @PluginMethod
  public void sync(PluginCall call) {
    getContext().getSharedPreferences(AnkaCore.P, 0).edit()
        .putInt("streak", call.getInt("streak", 0))
        .putString("last", call.getString("last", ""))
        .putInt("freeze", call.getInt("freeze", 0))
        .putString("name", call.getString("name", ""))
        .putBoolean("on", call.getBoolean("on", true))
        .putInt("hour", call.getInt("hour", 19))
        .putInt("min", call.getInt("min", 0))
        .putLong("seen", AnkaCore.todayNum())
        .putBoolean("deadSaid", false)
        .apply();
    /* Uygulama açıkken simge değiştirilmez (bazı telefonlarda uygulamayı kapatır).
       Simge, uygulama arka plana geçince MainActivity.onStop'ta ve gece yarısı alarmında güncellenir. */
    AnkaCore.refresh(getContext(), false);
    call.resolve();
  }

  private boolean granted() {
    return Build.VERSION.SDK_INT < 33
        || ContextCompat.checkSelfPermission(getContext(), "android.permission.POST_NOTIFICATIONS") == PackageManager.PERMISSION_GRANTED;
  }

  @PluginMethod
  public void notifState(PluginCall call) {
    JSObject r = new JSObject();
    r.put("granted", granted());
    call.resolve(r);
  }

  @PluginMethod
  public void askNotif(PluginCall call) {
    if (granted()) { notifState(call); return; }
    requestPermissionForAlias("notif", call, "notifCb");
  }

  @PluginMethod
  public void pinWidget(PluginCall call) {
    JSObject r = new JSObject();
    r.put("ok", AnkaCore.pinWidget(getContext(), call.getInt("size", 0)));
    call.resolve(r);
  }

  /* Yalnızca deneme sürümünde (Ayarlar > Simge denemesi): uygulamadan çıkınca bu simge görünür, tekrar girince silinir */
  @PluginMethod
  public void testIcon(PluginCall call) {
    getContext().getSharedPreferences(AnkaCore.P, 0).edit().putInt("iconTest", call.getInt("stage", -1)).apply();
    call.resolve();
  }

  /* Yazdır: WebView'in görünen sayfasını Android'in yazdırma ekranına gönderir (yazıcı ya da PDF olarak kaydet).
     WebView window.print() desteklemediği için öğretmen kâğıtları ve sertifikalar buradan yazdırılır.
     Sayfadaki @media print kuralları geçerlidir: yalnızca kâğıt ya da sertifika basılır. */
  @PluginMethod
  public void yazdir(PluginCall call) {
    final String ad = call.getString("ad", "BilimKivilcimi");
    getActivity().runOnUiThread(() -> {
      try {
        android.print.PrintManager pm = (android.print.PrintManager) getActivity().getSystemService(android.content.Context.PRINT_SERVICE);
        android.print.PrintDocumentAdapter adapter = getBridge().getWebView().createPrintDocumentAdapter(ad);
        android.print.PrintAttributes attrs = new android.print.PrintAttributes.Builder()
            .setMediaSize(android.print.PrintAttributes.MediaSize.ISO_A4).build();
        pm.print(ad, adapter, attrs);
        call.resolve();
      } catch (Exception e) {
        call.reject("Yazdırma açılamadı: " + e.getMessage());
      }
    });
  }

  @PermissionCallback
  private void notifCb(PluginCall call) { notifState(call); }
}
