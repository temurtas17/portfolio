---
title: Zigsum
summary: Sayıları birleştiren bir yol çizerek aritmetik bulmacaları çözdüğünüz, iOS ve Android için bulmaca oyunu. Temurtas Studios’un ilk oyunu.
role: Tasarım ve geliştirme
start: '2026'
status: in-progress
stack: [React Native, Expo, TypeScript, Expo Router, SVG]
featured: true
links:
  - label: Uygulama sayfası
    href: https://apps.temurtas.net/zigsum/
  - label: Gizlilik
    href: https://apps.temurtas.net/zigsum/gizlilik/
  - label: Destek
    href: https://apps.temurtas.net/zigsum/destek/
order: 4
---

## Genel bakış

Zigsum, Temurtas Studios adıyla geliştirdiğim ilk mobil oyun. Başlangıç sayısından parmağınızla bir yol çiziyorsunuz; girdiğiniz her hücredeki işlem (+, −, ×, ÷) sayınıza uygulanıyor ve hedefe tam hedef sayıyla ulaşmanız gerekiyor. Oyun Türkçe ve İngilizce olarak App Store ve Google Play’de yayınlanmaya hazırlanıyor.

## Modlar

- **Sayı Yolu:** Zorluğu giderek artan 100 bölüm. Bazı bölümlerde hedefe girmeden önce bütün hücrelerden geçmek gerekiyor.
- **Günlük Kasa:** Her gün herkes için aynı olan 4 haneli şifreyi, kaç rakamın doğru ya da yanlış yerde olduğunu söyleyen ipuçlarından 5 denemede bulmaya çalışıyorsunuz. Zorluk hafta boyunca artıyor; seri, istatistik ve paylaşılabilir sonuç kartı var.

## Teknik notlar

- Tek kod tabanından iOS ve Android: React Native ve Expo
- Ekranlar arası gezinme için Expo Router, oyun alanı çizimi için SVG
- Bölümler bir üretici ve çözücüyle hazırlanıyor; her bölümün tek bir tam isabetli çözümü olduğu betikle doğrulanıyor
- Günlük Kasa, tarihten türetilen bir tohumla cihazda üretiliyor; sunucu gerekmeden aynı gün herkes aynı bulmacayı görüyor
