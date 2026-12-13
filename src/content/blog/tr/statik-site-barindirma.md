---
title: 'Statik site nereye? GitHub Pages, Cloudflare, Netlify, Vercel ve VPS'
description: Ücretsiz statik barındırma seçeneklerinin sınırları ve kuralları, neden GitHub Pages'i seçtiğim ve ne zaman kendi sunucuma geçmem gerektiği. Aralık 2026 itibarıyla.
pubDate: 2026-12-13T12:01:00Z
draft: false
---

> Fiyatlar ve sınırlar sık değişiyor. Buradakiler Aralık 2026'da servislerin kendi sayfalarından; karar vermeden önce güncel hallerine bakmak lazım.

## Ortak mantık

GitHub Pages, Cloudflare, Netlify ve Vercel aynı işi yapıyor: repoyu bağla → her push'ta derle → CDN'den yayınla. Hepsinde ücretsiz HTTPS ve özel alan adı var. Farklar sınırlarda, kullanım kurallarında ve sunucu tarafı kod desteğinde.

## Ücretsiz katmanlar

| | GitHub Pages | Cloudflare | Netlify Free | Vercel Hobby |
|---|---|---|---|---|
| Trafik | 100 GB/ay (yumuşak sınır) | Statik dosyalar için sınırsız | Aylık 300 kredilik ortak havuzdan | 100 GB/ay |
| Derleme | GitHub Actions (public repoda ücretsiz) | Pages: ayda 500 derleme | Her production deploy 15 kredi | Dahil |
| Boyut | Site en fazla 1 GB | Pages: 20.000 dosya, dosya başına 25 MiB | — | — |
| Sunucu tarafı kod | Yok | Workers: günde 100.000 istek | Functions (kredi harcar) | Functions: ayda 1 milyon çağrı |
| Ticari kullanım | E-ticaret ve SaaS yasak | Serbest | Serbest | **Yasak** (reklam ve bağış da ticari sayılıyor) |
| Private repo | GitHub Pro gerekir | Olur | Olur | Olur |
| Sınır aşılınca | Uyarı, kısıtlama | Statik dosyalarda sınır yok | Proje ay sonuna kadar duraklar | Özellik 30 gün durur, hesap duraklatılabilir |

### Kısa notlar

- **GitHub Pages:** kod zaten GitHub'da, ek hesap yok, DNS'i taşımadan çalışıyor. Sunucu tarafı kod yok.
- **Cloudflare:** statik trafikte en cömert seçenek. Yeni projeler için artık Pages yerine **Workers (static assets)** öneriyor; Pages çalışmaya devam ediyor. Kök alan adını (`temurtas.net`) bağlamak için DNS'i Cloudflare'e taşımak gerekiyor. Bu da Namecheap'in e-posta yönlendirmesini bozar; yerine Cloudflare Email Routing kurmak lazım. Alt alan adları için CNAME yeterli.
- **Netlify:** 2025'te kredi sistemine geçti. Trafik, istekler, fonksiyonlar ve production deploy'lar aynı 300 kredilik havuzdan harcıyor. Hiç trafik olmasa bile ayda 20 deploy krediyi bitiriyor; sık push eden biri için dar.
- **Vercel:** Next.js için en rahat yer, ama Hobby planı yalnızca kişisel ve ticari olmayan kullanım için. Reklamlı bir oyunun sayfaları için uygun değil.

## Neden GitHub Pages?

- Kod zaten GitHub'da; ek hesap ya da ek panel yok.
- DNS Namecheap'te kalabiliyor, e-posta yönlendirmesi bozulmuyor.
- Portfolyo ve blog için sınırlar fazlasıyla yeterli; içerik ticari değil.
- Uygulamaların gizlilik ve destek sayfaları (`apps.temurtas.net`) da aynı yerde durabilir.

## Ne zaman başka yere geçerim?

| Durum | Seçenek |
|---|---|
| İletişim formu, küçük bir API | Harici form servisi ya da Cloudflare Workers / Netlify Functions |
| Ücret ödemeden private repodan yayın | Cloudflare |
| Ticari site, SaaS | Cloudflare, Netlify ya da VPS |
| Veritabanlı uygulamalar, açık kaynak projeleri kendim barındırmak | VPS |

## VPS: her şey benim elimde, sorumluluk da

VPS kiralık bir sanal sunucu. İstediğim her şeyi kurabilirim; karşılığında güncelleme, güvenlik ve yedek benim işim.

**Aralık 2026 fiyatları** (KDV hariç; Türkiye'den bireysel alımda %20 KDV eklenebiliyor):

| Plan | vCPU / RAM / Disk | Aylık | Not |
|---|---|---|---|
| Contabo Cloud VPS 4 | 4 / 8 GB / 100 GB | €5,76 | 24 ay taahhütle; ucuz ama disk ve CPU daha yavaş |
| netcup VPS 1000 G12.5 | 4 / 8 GB / 128 GB | €14,50 | 12 ay taahhüt |
| Hetzner CPX22 | 2 / 4 GB / 80 GB | ~$19,49 + IPv4 | 2026 zamlarından sonra; ucuz CX/CAX serileri satışta değil |

Açık kaynak uygulamalarda ilk tükenen kaynak RAM. Bir uygulama, veritabanı ve Redis ile birlikte genelde 0,5–1,5 GB yer; 3–4 uygulama için 8 GB rahat.

### Kurulum sırası (kendime not)

1. Ubuntu LTS, SSH anahtarıyla giriş; root girişi ve şifreyle giriş kapalı.
2. Güvenlik duvarı (UFW) yalnızca 22, 80 ve 443; `fail2ban` ve otomatik güvenlik güncellemeleri (`unattended-upgrades`).
3. Docker + Docker Compose; her uygulama ayrı klasörde, kendi `docker-compose.yml` dosyasıyla.
4. Önde **Caddy**: her alt alan adını ilgili container'a yönlendirir, sertifikaları kendisi alır ([HTTPS notları](/blog/https-sertifikasi/)).
5. Yedek: `restic` ile sunucunun dışına (Backblaze B2 ya da Cloudflare R2); ayda bir geri yükleme testi.
6. İzleme: sunucunun dışından (UptimeRobot vb.). Kendi kendini izleyen sunucu çökünce haber veremez.

> ⚠️ **Docker tuzağı:** `ports: "5432:5432"` gibi yayınlanan portlar UFW'yi atlar ve doğrudan internete açılır. Uygulamaların portlarını dışarı açmamak, Caddy ile aynı Docker ağına koymak gerekiyor. Port açmak şartsa `127.0.0.1:5432:5432` biçiminde yazılmalı.

### Karma yapı

Statik siteler GitHub Pages'te kalır (ücretsiz, VPS çökse de ayakta), yalnızca uygulamalar VPS'e gider:

```
temurtas.net        → GitHub Pages (portfolyo)
apps.temurtas.net   → GitHub Pages (uygulama sayfaları)
app1.temurtas.net   ┐
app2.temurtas.net   ├→ VPS: Docker Compose + Caddy
app3.temurtas.net   ┘
```

Toplam maliyet: ~€7/ay (Contabo, KDV dahil) + alan adı.

## Kaynaklar

- GitHub Docs: [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- Cloudflare: [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) · [Workers static assets: billing and limitations](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) · [Pages custom domains](https://developers.cloudflare.com/pages/platform/custom-domains/)
- Netlify: [Credit-based pricing plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)
- Vercel: [Hobby plan](https://vercel.com/docs/plans/hobby) · [Fair use guidelines](https://vercel.com/docs/limits/fair-use-guidelines)
- [Contabo VPS](https://contabo.com/en/vps/) · [netcup VPS](https://www.netcup.com/en/server/vps) · [Hetzner Cloud](https://www.hetzner.com/cloud/)
