import type { Lang } from '../i18n/ui';

type Localized<T = string> = Record<Lang, T>;

export const profile = {
  name: 'Mustafa Temurtaş',
  role: { tr: 'Full Stack Yazılım Geliştirici', en: 'Full Stack Developer' } as Localized,
  location: { tr: 'Ankara, Türkiye', en: 'Ankara, Türkiye' } as Localized,
  // Namecheap'te bu adres için e-posta yönlendirmesi tanımlı olmalı.
  email: 'merhaba@temurtas.net',
  links: [
    { label: 'GitHub', href: 'https://github.com/temurtas17' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mustafa-temurtas-140b8415a' },
  ],

  /** Ana sayfadaki kısa tanıtım (meta açıklaması olarak da kullanılır). */
  lede: {
    tr: 'Kamu kurumları için büyük ölçekli coğrafi bilgi sistemleri geliştiren bir full stack yazılım geliştiriciyim. Angular, Node.js ve PostgreSQL ile çalışıyorum; iş dışında Temurtas Studios adıyla mobil oyunlar yapıyorum.',
    en: 'I am a full stack developer building large-scale geographic information systems for public institutions in Türkiye. I work with Angular, Node.js and PostgreSQL, and make mobile games as Temurtas Studios on the side.',
  } as Localized,

  /** Ana sayfa başlığı ve altındaki paragraf. */
  greeting: { tr: 'Merhaba, ben Mustafa.', en: 'Hi, I’m Mustafa.' } as Localized,
  headline: {
    tr: 'Kamu kurumları için harita tabanlı yazılımlar geliştiriyorum.',
    en: 'I build map-based software for public institutions.',
  } as Localized,
  intro: {
    tr: 'Ankara’da ANKAGEO’da full stack geliştiriciyim. Angular, Node.js ve PostgreSQL ile Karayolları’ndan Milli Eğitim Bakanlığı’na büyük ölçekli coğrafi bilgi sistemleri üzerinde çalışıyorum. İş dışında Temurtas Studios adıyla mobil bulmaca oyunları yapıyorum.',
    en: 'I am a full stack developer at ANKAGEO in Ankara. With Angular, Node.js and PostgreSQL I work on large-scale geographic information systems for institutions such as the General Directorate of Highways and the Ministry of National Education. On the side, I make mobile puzzle games as Temurtas Studios.',
  } as Localized,
  facts: {
    tr: ['3+ yıl full stack deneyim', 'İTÜ Bilgisayar Mühendisliği', 'Kamu Bilişim Zirvesi Başarı Ödülü (GTBYS)'],
    en: ['3+ years full stack', 'ITU Computer Engineering', 'Public IT Summit Achievement Award (GTBYS)'],
  } as Localized<string[]>,

  /** Hakkımda sayfasının giriş paragrafları. */
  bio: {
    tr: [
      'İstanbul Teknik Üniversitesi Bilgisayar Mühendisliği bölümünden mezun oldum ve Kasım 2023’ten beri Ankara’da ANKAGEO’da full stack yazılım geliştirici olarak çalışıyorum.',
      'İşimin büyük kısmı kamu kurumlarına yönelik coğrafi bilgi sistemleri (CBS): Angular ile harita tabanlı arayüzler, Node.js ve PostgreSQL ile bu arayüzleri besleyen servisler. Karayolları Genel Müdürlüğü için geliştirilen ve Kamu Bilişim Zirvesi’nde Başarı Ödülü alan GTBYS projesinde iki yıldır geliştirici olarak yer alıyorum.',
      'İş dışında Temurtas Studios adıyla iOS ve Android için bulmaca oyunları geliştiriyorum; yapay zekâ ve makine öğrenmesi de şu sıralar öğrendiğim konular arasında.',
    ],
    en: [
      'I graduated in Computer Engineering from Istanbul Technical University, and since November 2023 I have been working as a full stack developer at ANKAGEO in Ankara.',
      'Most of my work is geographic information systems (GIS) for public institutions: map-based interfaces in Angular and the Node.js and PostgreSQL services behind them. For the past two years I have been a developer on GTBYS, a system built for the General Directorate of Highways that received an Achievement Award at the Public IT Summit (Kamu Bilişim Zirvesi).',
      'Outside of work I build puzzle games for iOS and Android as Temurtas Studios, and I am currently learning more about AI and machine learning.',
    ],
  } as Localized<string[]>,

  experience: [
    {
      company: 'ANKAGEO – Anka Coğrafi Bilgi Teknolojileri',
      role: { tr: 'Full Stack Yazılım Geliştirici', en: 'Full Stack Developer' },
      period: { tr: 'Kas 2023 – Halen', en: 'Nov 2023 – Present' },
      start: '2023',
      end: null,
      location: 'Ankara',
      points: {
        tr: [
          'Karayolları Genel Müdürlüğü için geliştirilen, Kamu Bilişim Zirvesi Başarı Ödüllü GTBYS’de Angular arayüzünü ve Node.js / PostgreSQL servislerini geliştiriyor ve bakımını yapıyorum.',
          'Arnavutköy Belediyesi’nin CKAN tabanlı açık veri portalını sıfırdan kurdum; kurulum, tema, veri aktarımı ve entegrasyonu yaklaşık iki ayda tamamladım.',
          'Hatay Büyükşehir Belediyesi için geliştirilen bir web platformunda backend geliştirici olarak API servislerine katkı sağladım.',
          'Milli Eğitim Bakanlığı’nın 81 ili kapsayan MEBCBS sisteminin bakım ve destek çalışmalarında yaklaşık altı ay görev aldım.',
        ],
        en: [
          'Developing and maintaining the Angular front end and Node.js / PostgreSQL services of GTBYS, an award-winning system for the General Directorate of Highways.',
          'Built the CKAN-based open data portal of Arnavutköy Municipality from scratch, covering setup, theming, data migration and integration in about two months.',
          'Contributed to the API services of a web platform for Hatay Metropolitan Municipality as a backend developer.',
          'Spent about six months on maintenance and support of MEBCBS, the Ministry of National Education’s nationwide GIS.',
        ],
      },
    },
    {
      company: 'Monad Software and Consulting',
      role: { tr: 'Stajyer, Ar-Ge', en: 'R&D Intern' },
      period: { tr: 'Tem – Ağu 2020', en: 'Jul – Aug 2020' },
      start: '2020',
      end: '2020',
      location: 'Ankara',
      points: {
        tr: ['Sağlık kurumlarının bilgi teknolojileri altyapısını planlamaya yönelik projelerde Java ve SQL ile çalıştım.'],
        en: ['Worked with Java and SQL on projects planning IT infrastructure for healthcare institutions.'],
      },
    },
    {
      company: 'Netaş Telekomünikasyon',
      role: { tr: 'Stajyer, Ar-Ge', en: 'R&D Intern' },
      period: { tr: 'Haz – Tem 2019', en: 'Jun – Jul 2019' },
      start: '2019',
      end: '2019',
      location: 'Ankara',
      points: {
        tr: ['MEB FATİH Projesi kapsamında, yetkili kullanıcıların okul dosyalarını yükleyip indirebildiği bir web ekranını React ve Bootstrap ile geliştirdim.'],
        en: ['Built a React and Bootstrap web screen for the Ministry of Education’s FATİH Project, letting authorised users upload and download school files.'],
      },
    },
  ],

  skills: [
    { group: { tr: 'Diller', en: 'Languages' }, items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'C++'] },
    { group: { tr: 'Frontend', en: 'Frontend' }, items: ['Angular', 'AngularJS', 'React', 'React Native', 'HTML', 'CSS'] },
    { group: { tr: 'Backend', en: 'Backend' }, items: ['Node.js', 'Express', 'Java'] },
    { group: { tr: 'Veri', en: 'Data' }, items: ['PostgreSQL', 'MySQL', 'Redis'] },
    { group: { tr: 'CBS', en: 'GIS' }, items: ['PostGIS', 'GeoServer', 'CKAN'] },
    { group: { tr: 'Araçlar', en: 'Tools' }, items: ['Docker', 'Git', 'GitHub'] },
  ],

  education: {
    school: { tr: 'İstanbul Teknik Üniversitesi', en: 'Istanbul Technical University' },
    degree: { tr: 'Bilgisayar Mühendisliği, Lisans', en: 'B.Sc. Computer Engineering' },
    period: '2017 – 2023',
    note: { tr: '%100 İngilizce eğitim', en: 'Taught entirely in English' },
  },

  languages: [
    { name: { tr: 'Türkçe', en: 'Turkish' }, level: { tr: 'Anadil', en: 'Native' } },
    { name: { tr: 'İngilizce', en: 'English' }, level: { tr: 'B2 anlama · B1 yazma · A2 konuşma', en: 'B2 reading · B1 writing · A2 speaking' } },
    { name: { tr: 'İspanyolca', en: 'Spanish' }, level: { tr: 'A1', en: 'A1' } },
  ],
};
