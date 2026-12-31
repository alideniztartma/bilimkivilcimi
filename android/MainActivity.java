package org.antiochrising.bilimkivilcimi;

import android.os.Build;
import android.os.Bundle;
import android.view.Display;
import android.view.WindowManager;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

/* Ekranın desteklediği en yüksek yenileme hızını (ör. 120 Hz) ister.
   Android, uygulama özellikle istemezse çoğu telefonda 60 Hz'de tutar. */
public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    registerPlugin(AnkaPlugin.class);
    super.onCreate(savedInstanceState);
    // Renkleri web arayüzünün kendi açık/koyu teması yönetir.
    // Android/OEM otomatik karartması aynı turuncunun iki farklı görünmesine yol açmasın.
    if (Build.VERSION.SDK_INT >= 29) {
      getWindow().getDecorView().setForceDarkAllowed(false);
      WebView webView = getBridge() == null ? null : getBridge().getWebView();
      if (webView != null) {
        webView.setForceDarkAllowed(false);
        if (Build.VERSION.SDK_INT >= 33) {
          webView.getSettings().setAlgorithmicDarkeningAllowed(false);
        } else {
          webView.getSettings().setForceDark(android.webkit.WebSettings.FORCE_DARK_OFF);
        }
      }
    }
    highRefresh();
  }

  @Override
  public void onResume() {
    super.onResume();
    highRefresh();
    /* Uygulamaya girildi: Anka'nın simgesi için "son görülme" bugün */
    try { AnkaCore.sp(this).edit().putLong("seen", AnkaCore.todayNum()).remove("iconTest").apply(); } catch (Exception e) { }
  }

  /* Uygulama arka plana geçince simgeyi güncelle (girildiyse mutlu Anka'ya döner).
     Açıkken değiştirmek bazı telefonlarda uygulamayı kapattığı için burada yapılır. */
  @Override
  public void onStop() {
    super.onStop();
    try { AnkaCore.setIcon(this, AnkaCore.iconStage(this)); } catch (Exception e) { }
  }

  private void highRefresh() {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return;
    try {
      Display d = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R ? getDisplay() : getWindowManager().getDefaultDisplay();
      if (d == null) return;
      Display.Mode cur = d.getMode();
      Display.Mode best = cur;
      for (Display.Mode m : d.getSupportedModes()) {
        if (m.getPhysicalWidth() == cur.getPhysicalWidth() && m.getPhysicalHeight() == cur.getPhysicalHeight()
            && m.getRefreshRate() > best.getRefreshRate()) best = m;
      }
      WindowManager.LayoutParams lp = getWindow().getAttributes();
      lp.preferredDisplayModeId = best.getModeId();
      lp.preferredRefreshRate = best.getRefreshRate();
      getWindow().setAttributes(lp);
    } catch (Exception e) { }
  }
}
