---
title: GitHub Pages nasıl çalışır? Kod, derleme ve yayın
description: Statik site ile sunucu arasındaki fark, GitHub Actions'ın siteyi nasıl derleyip yayınladığı ve Pages ayarlarının nerede olduğu üzerine notlarım.
pubDate: 2026-12-13T12:06:00Z
draft: false
---

Bu site GitHub Pages'te duruyor. Kurarken öğrendiklerimi unutmamak için not alıyorum. Bu yazı serinin girişi; [DNS](/blog/dns-kayitlari/), [bir isteğin yolculuğu](/blog/bir-istegin-yolculugu/), [HTTP durum kodları](/blog/http-durum-kodlari/), [HTTPS](/blog/https-sertifikasi/) ve [alternatifler](/blog/statik-site-barindirma/) ayrı yazılarda.

## Kısaca

GitHub Pages, GitHub'ın ücretsiz statik site barındırma servisi. Bir repodaki web dosyalarını (HTML, CSS, JS, görseller) alıp bir adresten yayınlıyor. Sunucuyu GitHub işletiyor, ben yalnızca dosyaları veriyorum.

## Statik ve dinamik

Statik sitede sunucu her ziyaretçiye **önceden hazırlanmış dosyaları olduğu gibi** gönderir. İstek geldiğinde sunucuda benim kodum çalışmaz.

| | Statik (GitHub Pages) | Dinamik (VPS vb.) |
|---|---|---|
| Sunucu ne yapar? | Hazır dosyayı gönderir | Her istekte kod çalıştırır (Node, Python…) |
| Veritabanı, giriş, form | Yok | Var |
| Bakım | Yok | Güncelleme, güvenlik, yedek |
| Hız | Çok yüksek, CDN'den gelir | Sunucunun gücü kadar |
| Maliyet | Ücretsiz | Aylık ücret |

JavaScript yine çalışır, ama ziyaretçinin **tarayıcısında**. Bu sitedeki tema düğmesi öyle çalışıyor.

Astro ile yazılmış bir site de sonuçta statik. Astro bütün sayfaları derleme sırasında HTML'e çeviriyor, Pages yalnızca bu hazır dosyaları sunuyor.

## VPS ile zihinsel model farkı

- **VPS'te** sunucu benim. Docker, container, reverse proxy kurarım; süreçler 7/24 çalışır, güncellemesi ve güvenliği bende.
- **Pages'te** benim adıma çalışan bir süreç ya da container yok. GitHub'ın dünyaya dağılmış ortak dosya sunucuları (CDN) dosyalarımı dağıtıyor.

## Kod ve derlenmiş çıktı nerede durur?

Repo → **Settings → Pages → Source** alanında iki seçenek var.

**1. Deploy from a branch (derleme yok)**

```
Repo (main dalı)              Pages
index.html, style.css   ──►   aynen yayınlanır
```

- Elle yazılmış HTML/CSS için. Repoda ne varsa o yayınlanır; kaynak ile yayındaki dosyalar aynı.
- Bu modda GitHub dosyaları Jekyll'den geçirir. İstemiyorsam köke boş bir `.nojekyll` dosyası koyarım.

**2. GitHub Actions (derleme var): bu site böyle**

```
Repo (kaynak kod) ──push──► Actions: geçici bir sanal makine açılır
                            bağımlılıklar kurulur, npm run build
                            dist/ klasörü "artifact" olarak yüklenir ──► Pages
                            (makine iş bitince silinir)
```

- Repoda **yalnızca kaynak kod** var. `dist/` commit edilmez, `.gitignore`'da durur.
- Derlenmiş çıktı yalnızca GitHub Pages'in kendi altyapısında saklanır.
- Her push'ta site yeniden derlenip yayınlanır.

Eskiden derlenmiş çıktı ayrı bir `gh-pages` dalına commit edilirdi. Artık gerek yok.

## GitHub Actions kısaca

- **Workflow:** `.github/workflows/` altındaki bir YAML dosyası. "Şu olay olunca şu işleri yap" der.
- **Job ve step:** İşler adımlardan oluşur. Her iş ayrı bir sanal makinede çalışır.
- **Runner:** GitHub'ın verdiği geçici Linux makinesi (`ubuntu-latest`). İş bitince silinir, geriye bir şey kalmaz.
- **Ücret:** Public repolarda standart runner'lar ücretsiz. Private repolarda aylık dakika kotası var.

Bu sitenin workflow'u (`.github/workflows/deploy.yml`), kısaltılmış hali:

```yaml
on:
  push:
    branches: [main]   # main'e her push'ta çalış
  workflow_dispatch:   # Actions sekmesinden elle de başlatılabilsin

permissions:
  contents: read       # kodu okuyabilsin
  pages: write         # Pages'e yayın yapabilsin
  id-token: write      # yayın sırasında kimliğini kanıtlayabilsin

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7      # repoyu makineye indir
      - uses: withastro/action@v6      # kur, derle, artifact olarak yükle
        with:
          node-version: 24

  deploy:
    needs: build                       # build başarılıysa çalış
    runs-on: ubuntu-latest
    environment:
      name: github-pages
    steps:
      - uses: actions/deploy-pages@v5  # artifact'ı yayına al
```

Pratikte:

- Derleme ~20 saniye, yayın ~10 saniye sürüyor.
- Her çalıştırmanın logu repodaki **Actions** sekmesinde.
- **Derleme hata verirse yayın yapılmaz.** Site eski haliyle kalır, GitHub e-posta atar. Yani bozuk bir push siteyi bozmaz.

## Ayarlar nerede?

- **Repo ayarı:** repo → **Settings → Pages**
  - **Source:** GitHub Actions
  - **Custom domain:** `temurtas.net`
  - **Enforce HTTPS:** işaretli
- **Hesap ayarı:** profil → **Settings → Pages**. Doğrulanmış alan adları (verified domains) burada.

## Özel alan adı: iki taraf birlikte çalışır

1. **DNS (Namecheap):** "temurtas.net'i soran GitHub'ın sunucularına gitsin." Ziyaretçiyi GitHub'a getirir.
2. **Custom domain ayarı (GitHub):** "temurtas.net için gelen istekte bu reponun dosyalarını göster." İsteği doğru repoya bağlar.

İkisinden biri eksikse site açılmaz. Custom domain ayarının iki yan etkisi var:

- `temurtas17.github.io/portfolio` ve `www.temurtas.net` adresleri `https://temurtas.net/`'e kalıcı olarak (301) yönlenir. Sitenin tek resmi adresi temurtas.net olur.
- Actions ile yayın yapıldığında repoda `CNAME` dosyası gerekmez; alan adı repo ayarında tutulur.

## Site türleri

| Tür | Repo | Adres |
|---|---|---|
| Kullanıcı sitesi (hesap başına 1) | `kullaniciadi.github.io` adlı repo | `kullaniciadi.github.io` |
| Proje sitesi (her repo için 1) | Herhangi bir repo, ör. `portfolio` | `kullaniciadi.github.io/portfolio` |
| Özel alan adlı site | Yukarıdakilerden biri + custom domain | `temurtas.net` |

Bu site bir proje sitesi + özel alan adı. `apps.temurtas.net` ise ayrı bir repodan (`temurtas17/apps`) yayınlanıyor; her repo kendi sitesini yayınladığı için birbirine karışmazlar.

## Sınırlar

- **Ücretsiz hesapta repo public olmalı.** Private repodan yayın GitHub Pro istiyor. Yayınlanan dosyalar zaten herkese açık; asıl dikkat edilecek şey kaynakta API anahtarı ya da `.env` gibi bir sır kalmaması.
- **Boyut ve trafik:** yayınlanan site en fazla 1 GB. Aylık 100 GB'lık yumuşak bir trafik sınırı var. Yayın 10 dakikadan uzun sürerse zaman aşımına uğrar.
- **Sunucu tarafı yok:** form, sayaç, giriş sistemi gerekirse harici bir servis, Cloudflare Workers ya da VPS lazım.
- **Kullanım kuralı:** ağırlıklı olarak ticari işlem yapan siteler (e-ticaret, SaaS) için kullanılamaz; şifre ya da kart numarası gibi hassas verileri toplamak için de uygun değil. Portfolyo, blog, dokümantasyon ve oyun destek sayfaları tam amacına uygun.
- **Önbellek:** dosyalar CDN'de 10 dakikaya kadar saklanıyor. Push'tan sonra değişiklik birkaç dakika geç görünebilir ([ayrıntısı](/blog/bir-istegin-yolculugu/)).

## Kaynaklar

- GitHub Docs: [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- GitHub Docs: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- GitHub Docs: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
