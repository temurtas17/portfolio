---
title: 'DNS notları: A, AAAA, CNAME, MX ve TXT'
description: Alan adının telefon rehberi. Kayıt türleri, IPv4 ile IPv6 farkı, kök alan adına neden CNAME konmadığı ve wildcard kaydın riski.
pubDate: 2026-12-13T12:05:00Z
draft: false
---

## DNS ne yapar?

Tarayıcıya `temurtas.net` yazınca tarayıcı önce DNS'e sorar: "bu ismin adresi ne?" Cevap sayısal bir IP adresidir. DNS alan adının telefon rehberi gibi; her kayıt rehberde bir satır.

Terimler:

- **`@`**: kök alan adının kendisi, yani `temurtas.net`.
- **`www`, `games`**: alt alan adları (`www.temurtas.net`, `games.temurtas.net`).
- **Yetkili sunucu (NS):** rehberin asıl tutulduğu yer. Benimki Namecheap'in sunucuları. DNS'i başka bir yere (ör. Cloudflare) taşımak, NS kayıtlarını değiştirmek demek.
- **TTL:** bir cevabın önbellekte kaç saniye tutulacağı.

## Kayıt türleri

| Kayıt | Cevapladığı soru | temurtas.net'teki örnek |
|---|---|---|
| **A** | Bu adın IPv4 adresi ne? | `@` → `185.199.108.153` (4 tane) |
| **AAAA** | Bu adın IPv6 adresi ne? | Yok (isteğe bağlı) |
| **CNAME** | Bu ad hangi adın takma adı? | `www` → `temurtas17.github.io` |
| **MX** | Bu adrese gelen e-posta nereye teslim edilsin? | Namecheap'in yönlendirme sunucuları |
| **TXT** | Bu alan adı hakkında yazılı beyan | SPF, GitHub doğrulama kodu |
| **NS** | Bu alan adının rehberini kim tutuyor? | Namecheap |

### A ve CNAME

- **A** doğrudan adres verir; tarayıcı o IP'ye bağlanır.
- **CNAME** "adresimi şu isme sor" der. Tarayıcı önce `temurtas17.github.io`'yu çözer, sonra onun IP'sine gider. Hedef IP'lerini değiştirirse benim bir şey yapmam gerekmez.

**Kök alan adına CNAME konamaz.** CNAME olan bir isimde başka kayıt bulunamaz; kökte ise zorunlu olarak NS ve SOA, çoğu zaman da MX ve TXT kayıtları var. Bu yüzden kökte A, `www`'de CNAME kullandım. Bazı DNS sağlayıcıları bunu ALIAS/ANAME kaydıyla ya da "CNAME flattening" ile taklit ediyor.

### TXT

Makinelerin okuduğu notlar. En yaygın kullanımları:

- **SPF** (`v=spf1 …`): bu alan adı adına hangi sunucuların e-posta gönderebileceği. Sahte e-postayı ve spam'e düşmeyi önler.
- **Alan adı doğrulama:** servis rastgele bir kod verir, ben DNS'e eklerim. Bunu ancak alan adının sahibi yapabildiği için sahiplik kanıtlanmış olur. GitHub'ınki `_github-pages-challenge-<kullanıcı>` adında.
- **DKIM ve DMARC:** e-posta imzası ve politikası. Kendi adıma e-posta göndermeye başlarsam lazım olacak.

### MX ve e-posta yönlendirme

`merhaba@temurtas.net`'e gelen e-postalar MX kaydındaki Namecheap sunucularına teslim ediliyor, onlar da kişisel posta kutuma iletiyor.

Not: Namecheap'in e-posta yönlendirmesi, alan adı Namecheap'in kendi DNS'ini kullanırken çalışıyor. DNS'i Cloudflare'e taşırsam önce Cloudflare Email Routing'i kurmam gerekir, yoksa e-postalar kaybolur.

## IPv4 ve IPv6

- **IPv4:** 4 sayıdan oluşur, ör. `185.199.108.153`. Toplam yaklaşık 4,3 milyar adres var ve dünyaya yetmedi. Operatörler bir adresi birçok müşteriye paylaştırarak (NAT) idare ediyor.
- **IPv6:** daha uzun, ör. `2606:50c0:8000::153`. Adres sayısı pratikte sınırsız. Mobil operatörler büyük ölçüde IPv6'ya geçti.
- **A kaydı IPv4, AAAA kaydı IPv6 adresi tutar.**

Yalnızca A kaydı olması sorun değil: IPv6 kullanan cihazlar operatörün çeviri sistemleri üzerinden IPv4 sitelere de ulaşabiliyor. GitHub Pages'in IPv6 adresleri `2606:50c0:8000::153`, `8001::153`, `8002::153` ve `8003::153`. İstersem dört AAAA kaydı olarak eklerim; şart değil.

## temurtas.net'in kayıtları (Aralık 2026)

| Tür | Host | Değer | Ne işe yarıyor |
|---|---|---|---|
| A ×4 | `@` | `185.199.108.153` … `185.199.111.153` | Siteyi GitHub Pages'e götürür |
| CNAME | `www` | `temurtas17.github.io.` | www'yi de GitHub'a götürür; GitHub kök adrese yönlendirir |
| TXT | `_github-pages-challenge-temurtas17` | GitHub'ın verdiği kod | Alan adının bu hesaba ait olduğunu kanıtlar |
| MX ×5 | `@` | `eforward1–5.registrar-servers.com` | E-posta yönlendirme |
| TXT | `@` | `v=spf1 include:spf.efwd.registrar-servers.com ~all` | Yönlendirilen e-postalar spam'e düşmesin |

MX ve SPF kayıtları Namecheap'te **Mail Settings → Email Forwarding** seçeneğiyle kendiliğinden geliyor; elle dokunmuyorum.

Kurulumda Namecheap'in iki varsayılan kaydını sildim: `@` için URL Redirect kaydı ve `www` → `parkingpage.namecheap.com` (park sayfası).

## Wildcard kaydı ve alt alan adı ele geçirme

`*` (wildcard) kaydı, tanımlanmamış bütün alt alan adlarını tek bir hedefe gönderir. Kendi sunucumda (VPS) mantıklı: hangi alt alan adının hangi uygulamaya gideceğine sunucudaki reverse proxy karar verir.

GitHub Pages'e yönlendirilmiş bir wildcard ise tehlikeli. `herhangibirsey.temurtas.net` GitHub'a gider; başka bir GitHub kullanıcısı o ismi kendi reposuna custom domain olarak yazarsa, benim alan adımda onun sitesi yayınlanır. Buna **subdomain takeover** deniyor.

Korunmak için:

- Wildcard'ı GitHub'a yönlendirme; her alt alan adını ayrı ve açık bir kayıtla tanımla.
- Alan adını GitHub hesabında **doğrula**. Doğrulanmış alan adına ve onun bir alt seviyesindeki adlara (ör. `games.temurtas.net`) yalnızca benim repolarım yayın yapabilir. Daha derin seviyeler (`a.b.temurtas.net`) bu korumanın dışında.
- Bir Pages sitesini silersem ona işaret eden DNS kaydını da sil. Sahipsiz kalan kayıt aynı riski taşır.

## Değişiklikler neden hemen görünmüyor?

"DNS yayılması" dediğimiz şey aslında önbelleklerin süresinin dolması. Çözümleyiciler (operatör, Google, Cloudflare) cevabı TTL süresince saklıyor. Kaydı değiştirince eski cevap, önbellekteki süresi bitene kadar dönmeye devam edebilir. Genelde birkaç dakika, en kötü birkaç saat sürer.

## Kontrol komutları

```bash
dig +short temurtas.net A          # IPv4 adresleri
dig +short temurtas.net AAAA       # IPv6 adresleri
dig +short www.temurtas.net CNAME  # takma ad
dig +short temurtas.net MX         # e-posta sunucuları
dig +short temurtas.net TXT        # SPF vb.
dig +short temurtas.net NS         # rehberi kim tutuyor
dig @1.1.1.1 +short temurtas.net   # belirli bir çözümleyiciye (Cloudflare) sor
```

## VPS olsaydı

Uygulamaları kendi sunucuma koyarsam her biri için ayrı bir A kaydı (`app1` → VPS'in IP'si) ya da tek bir `*` → VPS IP kaydı eklenir. Açıkça tanımlı kayıtlar (`@`, `www`, `games`) wildcard'dan önceliklidir; yani GitHub'daki siteler etkilenmez.

## Kaynaklar

- GitHub Docs: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- GitHub Docs: [Verifying your custom domain for GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
