---
title: Arnavutköy Belediyesi Açık Veri Portalı
shortTitle: Arnavutköy Açık Veri
summary: Belediyenin verilerini herkesin indirip API ile kullanabileceği hâle getiren, CKAN tabanlı açık veri portalı. Yaklaşık iki ayda sıfırdan kuruldu.
client: Arnavutköy Belediyesi
role: Geliştirici (uçtan uca)
start: '2024'
end: '2024'
stack: [CKAN, Python, Flask, Jinja2, PostgreSQL, Solr, Redis, Docker]
sourceUrl: https://github.com/temurtas17/Arnavutkoy_ckan
featured: true
order: 2
---

## Genel bakış

Arnavutköy Belediyesi’nin ve bağlı kurumlarının verilerini açık ve erişilebilir kılmak için geliştirilmiş bir açık veri portalı. Altyapı olarak dünyada pek çok kamu kurumunun kullandığı açık kaynaklı veri portalı yazılımı **CKAN** seçildi.

## Benim rolüm

Portalı sıfırdan kurdum ve yaklaşık iki ayda yayına hazır hâle getirdim:

- CKAN ile PostgreSQL, Solr ve Redis bileşenlerinin Docker üzerinde kurulumu ve yapılandırılması
- Belediyenin kurumsal kimliğine uygun özel bir CKAN tema eklentisinin (Python, Jinja2, CSS) geliştirilmesi
- Veri setlerinin kategorilere ayrılarak portala aktarılması
- Portalın belediyenin mevcut web altyapısıyla entegrasyonu

## Portalda neler var

- Kategorilere ayrılmış veri setleri ve gelişmiş arama, filtreleme
- Veri setlerini CSV, JSON ve XML gibi formatlarda indirme
- Tarayıcıda veri önizleme ve basit görselleştirmeler
- Verilere programatik erişim için CKAN API’si
- Kullanıcı hesapları ve veri setlerini takip etme
