---
title: Yemek Tarifi Uygulaması
shortTitle: Recipe App
summary: TheMealDB API’si üzerine kurulu, kategori, mutfak ve malzemeye göre tarif keşfetmeyi ve favorileri kaydetmeyi sağlayan full stack web uygulaması.
role: Kişisel proje
start: '2025'
end: '2025'
stack: [React, TypeScript, Vite, Node.js, Express, Prisma, PostgreSQL, Docker]
sourceUrl: https://github.com/temurtas17/Recipe-App
order: 5
---

## Genel bakış

Yemek tariflerini kategoriye, mutfağa (bölgeye) ya da elinizdeki malzemeye göre keşfetmenizi sağlayan bir web uygulaması. Tarif verisi açık bir kaynak olan [TheMealDB](https://www.themealdb.com/) API’sinden geliyor; kullanıcının favorileri ise uygulamanın kendi veritabanında tutuluyor.

## Mimari

- **Frontend:** React, TypeScript ve Vite; sayfalar arası gezinme için React Router.
- **Backend:** Express ile yazılmış bir API. TheMealDB çağrılarını tek bir yerde toplayan bir ara katman görevi görüyor ve favori işlemlerini yönetiyor.
- **Veritabanı:** PostgreSQL, erişim katmanı olarak Prisma ORM.
- **Çalıştırma:** Frontend, backend ve veritabanı Docker Compose ile tek komutla ayağa kalkıyor.

## Özellikler

- Kategorilere, mutfaklara ve malzemelere göre tarif listeleme
- Tarif detaylarını (malzemeler ve yapılış) açılır pencerede gösterme
- Tarifleri favorilere ekleme ve favorilerden çıkarma
