# Anka'nın ruh hâli simgeleri

Uygulamaya girilmeyen gün sayısına göre telefondaki simge değişir (AnkaCore.iconStage):

| Gün | Simge |
|---|---|
| 0 | Mutlu (ana logo, assets/icon-*.png) |
| 1 | Meraklı |
| 2 | Uykulu |
| 3 | Üzgün |
| 4-6 | Ağlıyor |
| 7+ | Bayıldı |

- `anka_moods.py`: ana logonun SVG kopyası ve ruh hâlleri (cairosvg ile PNG'ye çevirir).
- `make_icons.sh`: PNG'leri `android/res` altına uyarlanabilir simge + her yoğunluk için kare/yuvarlak simge olarak koyar.

Telefon simgeyi daire/kare keserek ortadaki ~%66'yı gösterir; süsler (soru işareti, Zzz) bu alanın içinde.
