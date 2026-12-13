export const languages = { tr: 'Türkçe', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'tr';

/** Her sayfanın iki dildeki adresi. Dil değiştirici bu eşleşmeyi kullanır. */
export const routes = {
  home: { tr: '/', en: '/en/' },
  projects: { tr: '/projeler/', en: '/en/projects/' },
  about: { tr: '/hakkimda/', en: '/en/about/' },
  blog: { tr: '/blog/', en: '/en/blog/' },
} as const;

export const projectUrl = (lang: Lang, slug: string) => `${routes.projects[lang]}${slug}/`;
export const postUrl = (lang: Lang, slug: string) => `${routes.blog[lang]}${slug}/`;

export const ui = {
  tr: {
    'nav.projects': 'Projeler',
    'nav.about': 'Hakkımda',
    'nav.blog': 'Blog',
    'nav.skip': 'İçeriğe geç',
    'theme.toggle': 'Açık/koyu tema',
    'lang.switch': 'English',
    'lang.switchShort': 'EN',

    'home.selected': 'Seçili işler',
    'home.allProjects': 'Tüm projeler',
    'home.experience': 'Deneyim',
    'home.moreAbout': 'Özgeçmişin tamamı',
    'home.latestPosts': 'Son yazılar',

    'contact.title': 'İletişim',
    'contact.text': 'Bir proje, iş fırsatı ya da sadece merhaba demek için e-posta gönderebilirsiniz.',

    'projects.title': 'Projeler',
    'projects.intro':
      'Kamu kurumları için geliştirdiğim coğrafi bilgi sistemleri ve kişisel projelerim.',
    'project.client': 'Kurum',
    'project.role': 'Rol',
    'project.period': 'Dönem',
    'project.stack': 'Teknolojiler',
    'project.links': 'Bağlantılar',
    'project.live': 'Canlı site',
    'project.source': 'Kaynak kod',
    'project.present': 'Halen',
    'project.back': 'Tüm projeler',
    'project.personal': 'Kişisel proje',
    'status.in-progress': 'Geliştiriliyor',

    'about.title': 'Hakkımda',
    'about.experience': 'Deneyim',
    'about.skills': 'Teknik beceriler',
    'about.education': 'Eğitim',
    'about.languages': 'Diller',

    'blog.title': 'Blog',
    'blog.intro': 'Yazılım, coğrafi bilgi sistemleri ve oyun geliştirme üzerine notlar.',
    'blog.empty': 'Henüz yazı yok. Yakında.',
    'blog.back': 'Tüm yazılar',

    'notFound.title': 'Sayfa bulunamadı',
    'notFound.text': 'Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.',
    'notFound.home': 'Ana sayfaya dön',

    'footer.built': 'Astro ile yapıldı, GitHub Pages’te yayında.',
  },
  en: {
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.blog': 'Blog',
    'nav.skip': 'Skip to content',
    'theme.toggle': 'Light/dark theme',
    'lang.switch': 'Türkçe',
    'lang.switchShort': 'TR',

    'home.selected': 'Selected work',
    'home.allProjects': 'All projects',
    'home.experience': 'Experience',
    'home.moreAbout': 'Full résumé',
    'home.latestPosts': 'Latest writing',

    'contact.title': 'Contact',
    'contact.text': 'For a project, a job opportunity or just to say hello, send me an email.',

    'projects.title': 'Projects',
    'projects.intro':
      'Geographic information systems I have built for public institutions, plus personal projects.',
    'project.client': 'Client',
    'project.role': 'Role',
    'project.period': 'Period',
    'project.stack': 'Stack',
    'project.links': 'Links',
    'project.live': 'Live site',
    'project.source': 'Source code',
    'project.present': 'Present',
    'project.back': 'All projects',
    'project.personal': 'Personal project',
    'status.in-progress': 'In development',

    'about.title': 'About',
    'about.experience': 'Experience',
    'about.skills': 'Technical skills',
    'about.education': 'Education',
    'about.languages': 'Languages',

    'blog.title': 'Blog',
    'blog.intro': 'Notes on software, geographic information systems and game development.',
    'blog.empty': 'No posts yet. Coming soon.',
    'blog.back': 'All posts',

    'notFound.title': 'Page not found',
    'notFound.text': 'The page you are looking for may have moved or never existed.',
    'notFound.home': 'Back to home',

    'footer.built': 'Built with Astro, hosted on GitHub Pages.',
  },
} as const;

export type UiKey = keyof (typeof ui)['tr'];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'tr' ? 'en' : 'tr';
}

const monthsTr = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

export function formatDate(date: Date, lang: Lang) {
  if (lang === 'tr') {
    return `${date.getUTCDate()} ${monthsTr[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
  }
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
