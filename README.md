# temurtas.net

Mustafa Temurtaş’ın kişisel portfolyo sitesi. [Astro](https://astro.build) ile yazıldı, GitHub Pages’te yayınlanıyor.
Türkçe (`/`) ve İngilizce (`/en/`) iki dilli.

## Komutlar

Node ≥ 22.23 gerekir (`nvm use 24`).

| Komut | Ne yapar |
|---|---|
| `npm install` | Bağımlılıkları kurar |
| `npm run dev` | Geliştirme sunucusu: http://localhost:4321 |
| `npm run build` | Tip kontrolü + `dist/` klasörüne üretim derlemesi |
| `npm run preview` | Derlenmiş siteyi yerelde önizler |
| `npm run images` | Favicon ve paylaşım görsellerini (`public/og-*.png`) yeniden üretir |

## İçerik nerede?

| Ne | Dosya |
|---|---|
| Ad, tanıtım, deneyim, beceriler, eğitim, diller, bağlantılar, e-posta | `src/data/profile.ts` |
| Projeler | `src/content/projects/tr/*.md` ve `src/content/projects/en/*.md` |
| Blog yazıları | `src/content/blog/tr/*.md` ve `src/content/blog/en/*.md` |
| Arayüz metinleri (menü, başlıklar) | `src/i18n/ui.ts` |
| Renkler ve yazı tipleri | `src/styles/global.css` (en üstteki değişkenler) |

### Yeni proje eklemek

1. `src/content/projects/tr/` altına `proje-adi.md` oluşturun (mevcut bir dosyayı kopyalamak en kolayı).
   Dosya adı adres olur: `/projeler/proje-adi/`.
2. İngilizcesini aynı dosya adıyla `src/content/projects/en/` altına koyun.
3. `featured: true` ana sayfada gösterir, `order` sıralamayı belirler.

### Yeni blog yazısı

`src/content/blog/tr/ornek-yazi.md` şablonunu kopyalayın ve `draft: false` yapın. Menüdeki Blog bağlantısı
ilk yazı yayınlanınca kendiliğinden görünür.

## Yayın

`main` dalına her push’ta `.github/workflows/deploy.yml` siteyi derleyip GitHub Pages’e yayınlar (1–2 dakika).
Alan adı ayarı: depo → Settings → Pages → Custom domain = `temurtas.net`.
