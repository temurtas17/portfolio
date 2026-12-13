---
title: "temurtas.net'e girince ne oluyor? Anycast, CDN ve sanal sunucu"
description: Aynı dört IP adresi milyonlarca siteye nasıl hizmet veriyor, istek hangi sunucuya gidiyor ve GitHub hangi siteyi göstereceğini nereden biliyor?
pubDate: 2026-12-13T12:04:00Z
draft: false
---

Tarayıcıya `temurtas.net` yazdığımda arka planda olanlar, adım adım:

```
1. DNS       temurtas.net → 185.199.108.153 (ve 3 adres daha)
2. Anycast   paket, bu IP'yi duyuran en yakın veri merkezine gider (ör. Viyana)
3. TLS       "temurtas.net ile konuşmak istiyorum" (SNI) → doğru sertifika
4. HTTP      GET /   Host: temurtas.net → hangi repo?
5. Önbellek  dosya burada var mı? Yoksa GitHub'dan al, sakla, gönder
```

## 1. DNS: dört adres

DNS dört IPv4 adresi döndürüyor: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` ve `185.199.111.153`. Tarayıcı birini seçiyor; ulaşamazsa diğerini deniyor. Dördü farklı adres bloklarında olduğu için birindeki yönlendirme sorunu diğerlerini etkilemiyor. (Kayıtların ayrıntısı: [DNS notları](/blog/dns-kayitlari/))

## 2. Anycast: dört adres, dört sunucu değil

İlk sezgim "dört sunucu var, site dördünde de yüklü" oldu. Öyle değil.

Bu adreslerin her biri **anycast**: aynı IP, dünyanın birçok yerindeki veri merkezlerinden aynı anda duyuruluyor. İnternetin yönlendirme sistemi (BGP) paketi, o IP'yi duyuranlar arasından ağ açısından en yakın olana götürüyor. İstanbul'dan giren de New York'tan giren de aynı IP'ye bağlanıyor, ama farklı şehirlerdeki farklı makinelere ulaşıyor.

GitHub Pages bu iş için **Fastly** CDN'ini kullanıyor.

## 3. TLS ve SNI

HTTPS bağlantısı kurulurken, şifreleme başlamadan önce tarayıcı hangi alan adına bağlanmak istediğini söylüyor. Buna **SNI** (Server Name Indication) deniyor. Sunucu buna bakıp doğru sertifikayı, yani `temurtas.net` için olanı sunuyor. Aynı IP'de binlerce farklı alan adının sertifikası durabildiği için bu adım şart. (Sertifikanın ayrıntısı: [HTTPS notları](/blog/https-sertifikasi/))

## 4. Host başlığı: hangi site?

Bağlantı kurulunca tarayıcı isteği gönderiyor:

```http
GET / HTTP/1.1
Host: temurtas.net
```

GitHub'ın elinde bir eşleme tablosu var. Tablo her reponun **Custom domain** ayarından doluyor:

```
temurtas.net         → temurtas17/portfolio
games.temurtas.net   → temurtas17/games   (ileride)
```

Milyonlarca Pages sitesi aynı dört IP'yi paylaşıyor ve hepsi bu yolla ayrılıyor. Benzetmesi: IP binanın adresi, `Host` daire numarası. Buna **sanal sunucu (virtual hosting)** deniyor. VPS'te Caddy ya da Nginx de tek IP'de birden fazla siteyi aynı yöntemle sunuyor.

Bu yüzden `games.temurtas.net` için de aynı GitHub adresine işaret eden bir CNAME yeterli olacak: DNS ikisini aynı binaya getirir, `Host` başlığı doğru daireyi seçer.

## 5. Önbellek

Sitenin asıl kopyası GitHub'da; Actions'ın derleyip yüklediği hali. CDN sunucuları bir dosya ilk istendiğinde onu GitHub'dan alıp bir süre saklıyor. Yani site her şehirde kopyalanmış olarak durmuyor; istendiği yerde geçici bir kopyası oluşuyor.

Bunu cevap başlıklarında görmek mümkün:

```bash
curl -sI https://temurtas.net | grep -iE 'x-served-by|x-cache|cache-control|^age'
```

```
cache-control: max-age=600       ← en fazla 10 dakika saklanabilir
age: 0                           ← önbellekte kaç saniyedir duruyor
x-served-by: cache-vie6366-VIE   ← cevabı Fastly'nin Viyana sunucusu verdi
x-cache: HIT                     ← dosya orada zaten vardı (MISS: GitHub'dan alındı)
```

Pratik sonucu: push'tan sonra değişiklik bazı ziyaretçilere birkaç dakika (en fazla ~10) eski haliyle görünebilir. Tarayıcının da kendi önbelleği var; zorla yenilemek için macOS'ta Cmd+Shift+R.

## Yönlendirmeler

Sitenin tek resmi adresi `https://temurtas.net/`. Diğer adresler oraya kalıcı yönlendirmeyle (301) gidiyor:

| İstenen adres | Cevap |
|---|---|
| `http://temurtas.net` | 301 → `https://temurtas.net/` (Enforce HTTPS sayesinde) |
| `https://www.temurtas.net` | 301 → `https://temurtas.net/` |
| `https://temurtas17.github.io/portfolio/` | 301 → `https://temurtas.net/` |

```bash
curl -sI http://temurtas.net | grep -iE '^(HTTP|location)'
```

Tek adres olması arama motorları için de önemli: aynı içerik birden fazla adreste görünmüyor.

200, 301, 304, 404 gibi kodların ne anlama geldiği: [HTTP durum kodları](/blog/http-durum-kodlari/).
