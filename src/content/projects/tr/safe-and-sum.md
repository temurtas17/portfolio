---
title: "Safe & Sum"
summary: Yol çizerek dört işlem bulmacaları çözdüğünüz, her gün iki kasanın şifresini bulduğunuz iOS ve Android oyunu. Temurtas Studios’un ilk oyunu.
role: Tasarım ve geliştirme
start: '2026'
status: in-progress
stack: [React Native, Expo, TypeScript, Expo Router, SVG]
featured: true
links:
  - label: Uygulama sayfası
    href: https://apps.temurtas.net/safe-and-sum/
  - label: Gizlilik
    href: https://apps.temurtas.net/safe-and-sum/gizlilik/
  - label: Destek
    href: https://apps.temurtas.net/safe-and-sum/destek/
order: 4
---

## Genel bakış

Safe & Sum, Temurtas Studios adıyla geliştirdiğim ilk mobil oyun. Başlangıç sayısından parmağınızla bir yol çiziyorsunuz; girdiğiniz her hücredeki işlem (+, −, ×, ÷) sayınıza uygulanıyor ve hedefe tam hedef sayıyla ulaşmanız gerekiyor. Her gün ayrıca iki kasa ve herkese aynı bir koşu var. Oyun Türkçe ve İngilizce olarak App Store ve Google Play’de yayınlanmaya hazırlanıyor.

## Modlar

- **Sayı Yolu:** Zorluğu giderek artan 200 bölüm. Bazılarında hedefe girmeden önce bütün hücrelerden ya da kontrol noktalarından geçmek gerekiyor.
- **Şifre Kasası:** Dört haneli şifreyi, kaç rakamın doğru ya da yanlış yerde olduğunu söyleyen ipuçlarından beş denemede buluyorsunuz.
- **İşlem Kasası:** Dört çarkın rakamlarını "A + D = 9" gibi işlem ipuçlarından üç denemede çözüyorsunuz.
- **Günün Koşusu:** Herkese aynı sekiz bulmaca; puanlar Game Center ve Google Play Games’teki haftalık tabloda toplanıyor.

## Teknik notlar

- Tek kod tabanından iOS ve Android: React Native ve Expo
- Ekranlar arası gezinme için Expo Router, oyun alanı çizimi için SVG
- Bölümler bir üretici ve çözücüyle hazırlanıyor; her bölümün tek bir çözümü olduğu betikle doğrulanıyor
- Kasalar ve Günün Koşusu tarihten türetilen bir tohumla cihazda üretiliyor; sunucu gerekmeden aynı gün herkes aynı bulmacayı görüyor
- Ses, paylaşım, bulut kaydı ve oyun servisleri için Swift ve Kotlin ile yazılmış yerel modül; ilerleme iCloud’da ya da Play Games’te saklanıyor ve cihazlar arasında birleştiriliyor
