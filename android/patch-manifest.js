/* AndroidManifest.xml'e Anka'nın parçalarını ekler: canlı/bayılmış simge (activity-alias),
   widget, alarm alıcısı ve izinler. GitHub Actions'ta "npx cap add android"dan sonra çalışır. */
const fs = require('fs');
const f = 'android/app/src/main/AndroidManifest.xml';
let s = fs.readFileSync(f, 'utf8');
const launcher = /<intent-filter>\s*<action android:name="android.intent.action.MAIN"\s*\/>\s*<category android:name="android.intent.category.LAUNCHER"\s*\/>\s*<\/intent-filter>/;
if (!launcher.test(s)) throw new Error('MainActivity LAUNCHER intent-filter bulunamadı');
s = s.replace(launcher, '');
/* Ruh hâli simgeleri: uygulamaya girilmeyen gün sayısına göre AnkaCore.setIcon bunlardan birini açar.
   AnkaAlive ve AnkaDead adları eski sürümlerle aynı kalmalı (ad değişirse ana ekrandaki kısayol silinir). */
const alias = (name, on, icon) => `
        <activity-alias android:name=".${name}" android:targetActivity=".MainActivity" android:enabled="${on}" android:exported="true"
            android:icon="@mipmap/${icon}" android:roundIcon="@mipmap/${icon === 'ic_launcher' ? icon : icon + '_round'}" android:label="@string/app_name">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity-alias>`;
const extra = alias('AnkaAlive', true, 'ic_launcher') + alias('AnkaMerakli', false, 'ic_launcher_merakli') + alias('AnkaUykulu', false, 'ic_launcher_uykulu')
  + alias('AnkaUzgun', false, 'ic_launcher_uzgun') + alias('AnkaAgliyor', false, 'ic_launcher_agliyor') + alias('AnkaDead', false, 'ic_launcher_dead') + `
        <receiver android:name=".AnkaReceiver" android:exported="false">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
            </intent-filter>
        </receiver>
` + [['AnkaWidget', 'anka_widget_info', 'Anka (büyük)'], ['AnkaWidgetWide', 'anka_widget_wide_info', 'Anka (yatay)'], ['AnkaWidgetSmall', 'anka_widget_small_info', 'Anka (küçük)'], ['AnkaWidgetWeek', 'anka_widget_week_info', 'Anka (seri haftası)']].map(([n, x, l]) => `
        <receiver android:name=".${n}" android:exported="true" android:label="${l}">
            <intent-filter>
                <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
            </intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/${x}" />
        </receiver>`).join('') + '\n';
s = s.replace('</application>', extra + '    </application>');
/* Google Play / Aileler: gereksiz izinleri ve reklam kimliğini her koşulda kaldır (kütüphaneler eklemiş olsa bile) */
if (!/xmlns:tools=/.test(s)) s = s.replace('<manifest', '<manifest xmlns:tools="http://schemas.android.com/tools"');
const strip = ['com.google.android.gms.permission.AD_ID', 'android.permission.READ_EXTERNAL_STORAGE', 'android.permission.WRITE_EXTERNAL_STORAGE',
  'android.permission.READ_MEDIA_IMAGES', 'android.permission.READ_MEDIA_VIDEO', 'android.permission.READ_MEDIA_AUDIO', 'android.permission.ACCESS_COARSE_LOCATION',
  'android.permission.ACCESS_FINE_LOCATION', 'android.permission.RECORD_AUDIO', 'android.permission.CAMERA', 'android.permission.READ_PHONE_STATE',
  'android.permission.SCHEDULE_EXACT_ALARM', 'android.permission.USE_EXACT_ALARM'];
const rm = strip.map(n => `<uses-permission android:name="${n}" tools:node="remove" />`).join('\n    ');
s = s.replace('<application', `<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
    ${rm}
    <application android:usesCleartextTraffic="false"`);
fs.writeFileSync(f, s);
console.log(s);
