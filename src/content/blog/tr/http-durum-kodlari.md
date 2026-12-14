---
title: 'HTTP durum kodları: 200, 301, 404 ve diğerleri'
description: Sunucunun her cevabın başına koyduğu üç haneli sayı. Sınıflar, en sık görülen kodlar, temurtas.net'ten gerçek örnekler ve curl ile kontrol.
pubDate: 2026-12-13T12:03:00Z
draft: false
---

Sunucu her cevabın ilk satırına üç haneli bir **durum kodu** koyuyor: `HTTP/2 200`. Sayfayı açmadan da görebiliyorum:

```bash
curl -sI https://temurtas.net/                                    # yalnızca başlıklar
curl -s -o /dev/null -w "%{http_code}\n" https://temurtas.net/    # yalnızca kod
```

HTTP/1.1'de kodun yanında bir açıklama da gelir (`HTTP/1.1 404 Not Found`). HTTP/2'de bu açıklama kaldırıldı, yalnızca sayı gidiyor.

## Beş sınıf

İlk hane sınıfı söylüyor; bir kodu hiç bilmesem de ilk hanesinden ne olduğunu kestirebilirim.

| Sınıf | Anlamı | Akılda kalsın |
|---|---|---|
| **1xx** | Bilgi | "Devam et." Pratikte nadiren görülür |
| **2xx** | Başarılı | "Al, istediğin bu." |
| **3xx** | Yönlendirme, önbellek | "Başka yere bak" ya da "elindeki hâlâ güncel." |
| **4xx** | İstemci hatası | "Sen yanlış bir şey istedin." |
| **5xx** | Sunucu hatası | "Ben bozuldum." |

## En sık görülenler

### 1xx

- **101 Switching Protocols:** bağlantı başka bir protokole geçiyor; WebSocket bağlantıları böyle başlıyor.
- **103 Early Hints:** sunucu asıl cevap hazırlanırken "şu CSS'i şimdiden indirmeye başla" diyor.

### 2xx

- **200 OK:** istek başarılı, içerik gövdede.
- **201 Created:** yeni bir kayıt oluşturuldu; API'lerde POST sonrası.
- **204 No Content:** başarılı ama gövde yok; ör. silme işlemi.

### 3xx

- **301 Moved Permanently:** adres kalıcı olarak taşındı. Tarayıcılar ve arama motorları yeni adresi hatırlıyor, eski adresin arama sıralaması yenisine geçiyor.
- **302 Found:** geçici yönlendirme. Arama motorları eski adresi tutmaya devam ediyor.
- **307 / 308:** 302 ve 301'in katı halleri. İstek yöntemini (ör. POST) değiştirmeden yönlendiriyorlar.
- **304 Not Modified:** "Elindeki kopya hâlâ güncel, yeniden göndermiyorum." Gövde yok; bant genişliği kazancı.

### 4xx

- **400 Bad Request:** istek bozuk; hatalı JSON, eksik parametre.
- **401 Unauthorized:** kimlik doğrulaması gerekiyor, yani giriş yapılmamış. Adı yanıltıcı; aslında "kim olduğunu bilmiyorum" demek.
- **403 Forbidden:** kim olduğun biliniyor ama yetkin yok.
- **404 Not Found:** böyle bir adres yok.
- **405 Method Not Allowed:** adres var ama bu yöntem desteklenmiyor.
- **410 Gone:** kalıcı olarak silindi; 404'ten daha kesin bir "yok".
- **418 I'm a teapot:** 1998 tarihli bir 1 Nisan şakası (RFC 2324, "çaydanlık kontrol protokolü"). Bazı sunucular gerçekten döndürüyor.
- **429 Too Many Requests:** çok sık istek atıldı, hız sınırına takıldı. Cloudflare Workers'ın ücretsiz kotası aşılınca bu dönüyor.

### 5xx

- **500 Internal Server Error:** sunucudaki kod hata verdi.
- **502 Bad Gateway:** öndeki proxy (Caddy, Nginx, CDN) arkadaki uygulamadan geçerli bir cevap alamadı. VPS'te en sık görüleni: container çökmüş ya da Caddyfile'daki container adı veya port yanlış.
- **503 Service Unavailable:** sunucu geçici olarak hizmet veremiyor; bakım ya da aşırı yük.
- **504 Gateway Timeout:** proxy arkadaki uygulamadan zamanında cevap alamadı.

## temurtas.net'ten gerçek örnekler

| İstek | Kod | Neden |
|---|---|---|
| `GET https://temurtas.net/` | 200 | Sayfa var |
| `GET https://temurtas.net/olmayan-sayfa/` | 404 | Böyle bir dosya yok; GitHub sitenin kendi 404 sayfasını gösteriyor |
| `GET http://temurtas.net/` | 301 → `https://temurtas.net/` | HTTPS zorunlu |
| `GET https://www.temurtas.net/` | 301 → `https://temurtas.net/` | Tek resmi adres |
| `GET https://temurtas.net/projeler` | 301 → `https://temurtas.net/projeler/` | Klasör adresinin sonuna `/` ekleniyor |
| `POST https://temurtas.net/` | 405 | Statik sitede POST'u işleyecek kod yok |
| Aynı sayfa, ETag ile yeniden | 304 | Sayfa değişmemiş |
| `GET https://yok.temurtas.net/` | Kod yok | Böyle bir DNS kaydı yok; istek sunucuya hiç ulaşmıyor. curl bu durumda `000` yazıyor |

Son satır önemli bir ayrım: **durum kodu ancak bir sunucuya ulaşılınca gelir.** DNS çözülemezse, bağlantı kurulamazsa ya da sertifika hatalıysa ortada bir HTTP kodu yoktur; tarayıcı kendi hata sayfasını gösterir.

### 404 sayfası

Astro'da `src/pages/404.astro` dosyası derlemede `404.html` oluyor. GitHub Pages bulamadığı her adres için bu dosyayı **404 koduyla** gönderiyor.

Kodun doğru olması önemli. "Sayfa bulunamadı" yazan ama 200 dönen bir sayfaya **soft 404** deniyor; arama motorları onu gerçek bir sayfa sanıp dizine ekleyebiliyor.

### 304 ve önbellek doğrulama

Sunucu her dosyayla birlikte bir **ETag** (içeriğin parmak izi) ve **Last-Modified** (son değişiklik zamanı) gönderiyor:

```
etag: "6b1ec669-3c2f"
last-modified: Sun, 13 Dec 2026 16:23:05 GMT
```

Tarayıcı aynı dosyayı yeniden isterken bunları geri yolluyor (`If-None-Match`, `If-Modified-Since`). Dosya değişmediyse sunucu gövdesiz bir **304** dönüyor, tarayıcı elindeki kopyayı kullanıyor. ETag her yayında değişiyor.

```bash
curl -sI -H 'If-None-Match: "6b1ec669-3c2f"' https://temurtas.net/ | head -1
# HTTP/2 304
```

## 301 mi, 302 mi?

- Adres kalıcı olarak değiştiyse **301** (ya da 308).
- Geçici durumlar için **302** (ya da 307): bakım sayfası, giriş sonrası yönlendirme, deneme amaçlı yönlendirme.
- Tarayıcılar 301'i uzun süre önbellekte tutuyor. Yanlış bir 301'i geri almak zor; denerken 302 ile başlamak daha güvenli.

## Nasıl kontrol edilir?

- **Tarayıcı:** Geliştirici araçları (macOS'ta Cmd+Option+I) → **Network** sekmesi → **Status** sütunu. "Preserve log" açıkken yönlendirme zinciri de görünüyor.
- **curl:**

```bash
curl -sI https://temurtas.net/                                    # başlıklar
curl -s -o /dev/null -w "%{http_code}\n" https://temurtas.net/    # yalnızca kod
curl -sIL http://www.temurtas.net/ | grep -iE '^(HTTP|location)'  # yönlendirme zinciri
```

Son komutun çıktısı:

```
HTTP/1.1 301 Moved Permanently
Location: https://temurtas.net/
HTTP/2 200
```

Tek adımda doğru adrese varıyor; ara yönlendirme yok.

## Kaynaklar

- MDN: [HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
- IETF: [RFC 9110, HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110) · [RFC 2324](https://www.rfc-editor.org/rfc/rfc2324)
- GitHub Docs: [Creating a custom 404 page for your GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)
