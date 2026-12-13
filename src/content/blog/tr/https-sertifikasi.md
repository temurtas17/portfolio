---
title: "HTTPS sertifikası: Let's Encrypt, ACME ve otomatik yenileme"
description: Sertifika ne işe yarar, GitHub Pages onu nasıl kendiliğinden alır, kendi sunucumda Caddy ya da Certbot ile nasıl alırım ve süreler neden kısalıyor?
pubDate: 2026-12-13T12:02:00Z
draft: false
---

## Sertifika ne işe yarar?

İki şeye:

1. **Kimlik:** "Bu sunucu gerçekten temurtas.net." Tarayıcının güvendiği bir sertifika otoritesi (CA) bunu imzalıyor.
2. **Şifreleme:** tarayıcı ile sunucu arasındaki trafik okunamaz ve değiştirilemez hale geliyor.

Sertifikada hangi adlar için geçerli olduğu, kimin verdiği ve geçerlilik tarihleri yazıyor. Gizli anahtar (private key) sunucuda kalıyor, hiçbir yere gönderilmiyor.

Bu sitenin sertifikasına bakmak için:

```bash
echo | openssl s_client -connect temurtas.net:443 -servername temurtas.net 2>/dev/null \
  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName
```

```
subject=CN=temurtas.net
issuer=C=US, O=Let's Encrypt, CN=YR2
notBefore=Dec 13 17:44:24 2026 GMT
notAfter=Mar 13 17:44:23 2027 GMT
X509v3 Subject Alternative Name:
    DNS:temurtas.net, DNS:www.temurtas.net
```

## Let's Encrypt ve ACME

**Let's Encrypt** ücretsiz ve tamamen otomatik çalışan bir CA. Sunucular onunla **ACME** protokolüyle konuşuyor:

1. Sunucudaki program (ACME istemcisi): "temurtas.net için sertifika istiyorum."
2. Let's Encrypt: "Kanıtla." Rastgele bir kod (challenge) veriyor.
3. İstemci kodu yayınlıyor, Let's Encrypt kontrol ediyor.
4. Kontrol geçerse sertifika veriliyor. İstemci süre dolmadan aynı döngüyü kendisi tekrarlıyor.

Kanıtlamanın iki yaygın yolu:

| | HTTP-01 | DNS-01 |
|---|---|---|
| Nasıl? | Kod `http://<alan>/.well-known/acme-challenge/<token>` adresinde dosya olarak yayınlanır | Kod `_acme-challenge.<alan>` adında TXT kaydı olarak eklenir |
| Ön koşul | Alan adı bu sunucuyu göstermeli, 80 portu açık olmalı | İstemci DNS sağlayıcısının API'sine erişebilmeli |
| Wildcard (`*.temurtas.net`) | Olmaz | Olur |
| Ne zaman? | Çoğu durumda; varsayılan | Wildcard sertifika ya da 80 portu kapalı sunucu |

## GitHub Pages'te

Hiçbir şey yapmıyorum. Custom domain girilip DNS GitHub'ı gösterince GitHub sertifikayı Let's Encrypt'ten alıyor ve yeniliyor. Sertifika hazır olunca **Settings → Pages → Enforce HTTPS** işaretleniyor; bu da `http://` isteklerini `https://`'e yönlendiriyor.

### Yaşadığım sorun: sertifika gelmedi

DNS doğruydu, alan adı doğrulanmıştı, GitHub'ın kendi kontrolü de "HTTPS'e uygun" diyordu. Yine de sertifika 50 dakika boyunca oluşmadı. Muhtemelen GitHub ilk denemeyi DNS her yere yayılmadan yaptı ve süreç takılı kaldı.

**Çözüm:** custom domain'i kaldırıp yeniden eklemek. Sertifika saniyeler içinde geldi.

- **Arayüzden:** Settings → Pages → Custom domain → **Remove**, sonra alan adını yeniden yaz → **Save**.
- **Komut satırından** (`gh` ile):

```bash
# alan adını kaldır, sonra yeniden ekle
echo '{"cname":null}' | gh api -X PUT repos/temurtas17/portfolio/pages --input -
gh api -X PUT repos/temurtas17/portfolio/pages -f cname=temurtas.net

# durum: alan adı, sertifika, HTTPS zorunluluğu
gh api repos/temurtas17/portfolio/pages --jq '{cname, https_enforced, cert: .https_certificate.state}'

# sertifika "approved" olunca HTTPS'i zorunlu yap
gh api -X PUT repos/temurtas17/portfolio/pages -F https_enforced=true
```

HTTPS zorunluluğu açıldıktan sonra `http://` yönlendirmesinin bütün sunuculara yayılması ~8 dakika sürdü.

## Kendi sunucumda (VPS) olsaydı

Ön koşul her yolda aynı: A kaydı VPS'in IP'sini göstermeli, güvenlik duvarında 80 ve 443 portları açık olmalı.

### Caddy: her şey otomatik

Caddy, sertifikayı alma ve yenilemeyi, http→https yönlendirmesini kendisi yapan bir web sunucusu / reverse proxy. Bütün ayar bu kadar:

```
temurtas.net {
    root * /srv/portfolyo
    file_server
}

www.temurtas.net {
    redir https://temurtas.net{uri} permanent
}

app1.temurtas.net {
    reverse_proxy app1:3000
}
```

Caddy ilk açılışta bu adların her biri için ayrı sertifika alıyor; yeni bir alt alan adı eklemek için bir blok yazmak yetiyor.

Docker'da çalıştırırken Caddy'nin veri klasörünü (`/data`) kalıcı bir volume'a bağlamak şart. Yoksa her yeniden başlatmada sertifikalar kaybolur, Caddy yeniden ister ve Let's Encrypt'in sınırlarına (aynı ad kümesi için haftada 5 sertifika) takılabilir.

### Nginx + Certbot

```bash
sudo snap install --classic certbot
sudo ln -s /snap/bin/certbot /usr/bin/certbot
sudo certbot --nginx -d temurtas.net -d www.temurtas.net
```

Certbot sertifikayı alıp `/etc/letsencrypt/live/temurtas.net/` altına koyuyor (`fullchain.pem`, `privkey.pem`), Nginx ayarına `ssl_certificate` satırlarını ekliyor ve yenileme için bir zamanlayıcı kuruyor. Yenilemeyi denemek için: `sudo certbot renew --dry-run`.

### Wildcard sertifika

`*.temurtas.net` için DNS-01 zorunlu; Caddy ya da Certbot'un Namecheap API'sine erişmesi gerekiyor. Namecheap API erişimini bazı koşullara (hesap bakiyesi ya da harcama geçmişi, IP izin listesi) bağlıyor. Çoğu durumda buna gerek yok: Caddy her alt alan adı için HTTP-01 ile ayrı sertifika alıyor.

## Süreler kısalıyor

| Tarih | Let's Encrypt'in varsayılan sertifika süresi |
|---|---|
| Bugün | 90 gün |
| 10 Şubat 2027 | 64 gün |
| 16 Şubat 2028 | 45 gün |

Sektör kuralları (CA/Browser Forum) da bütün genel TLS sertifikaları için üst sınırı kademeli düşürüyor; 15 Mart 2029'dan itibaren en fazla 47 gün.

Bunun anlamı:

- **Elle yenileme artık bir seçenek değil**, otomasyon şart. GitHub Pages ve Caddy bunu zaten yapıyor.
- "60 günde bir yenile" gibi sabit ayarlar yetmeyecek. İstemci yenileme zamanını sertifikanın ömrüne göre kendisi belirlemeli; Let's Encrypt ömrün yaklaşık üçte ikisinde yenilemeyi öneriyor.
- Let's Encrypt Haziran 2025'ten beri süre dolum uyarısı e-postası göndermiyor. Kendi sunucumda dışarıdan bir izleme kurmak iyi fikir; Uptime Kuma gibi araçlar sertifika süresini de kontrol edebiliyor.

## Kaynaklar

- GitHub Docs: [Securing your GitHub Pages site with HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- Let's Encrypt: [Challenge types](https://letsencrypt.org/docs/challenge-types/) · [Rate limits](https://letsencrypt.org/docs/rate-limits/)
- Let's Encrypt: [Decreasing certificate lifetimes to 45 days](https://letsencrypt.org/2025/12/02/from-90-to-45/) · [Upcoming features](https://letsencrypt.org/upcoming-features/)
- Let's Encrypt: [Expiration notification service has ended](https://letsencrypt.org/2025/06/26/expiration-notification-service-has-ended/)
- Caddy: [Automatic HTTPS](https://caddyserver.com/docs/automatic-https) · Certbot: [Instructions](https://certbot.eff.org/instructions)
