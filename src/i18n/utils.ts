import {
  ui,
  defaultLang,
  activeLanguages,
  type ActiveLang,
  type Lang,
  type UiKey,
} from './ui';

export function isActiveLang(lang: string): lang is ActiveLang {
  return (activeLanguages as readonly string[]).includes(lang);
}

export function getLangFromUrl(url: URL): ActiveLang {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang && isActiveLang(maybeLang)) {
    return maybeLang;
  }
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  const dict = ui[lang as ActiveLang] ?? ui[defaultLang];
  return function t(key: UiKey): string {
    return dict[key] ?? ui[defaultLang][key] ?? key;
  };
}

export function getLocalizedPath(lang: ActiveLang, path = ''): string {
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}

/** Swap language while preserving the rest of the path after /{lang}/ */
export function getLanguageSwitchPath(url: URL, target: ActiveLang): string {
  const segments = url.pathname.split('/').filter(Boolean);
  if (segments.length === 0) {
    return `/${target}/`;
  }
  if (isActiveLang(segments[0])) {
    segments[0] = target;
  } else {
    segments.unshift(target);
  }
  return `/${segments.join('/')}/`;
}

export function getAlternateLinks(url: URL): { lang: ActiveLang; href: string }[] {
  return activeLanguages.map((lang) => ({
    lang,
    href: getLanguageSwitchPath(url, lang),
  }));
}

export function statusKey(
  status: string,
): UiKey {
  const map: Record<string, UiKey> = {
    'in-development': 'status.in-development',
    'in-production': 'status.in-production',
    'post-production': 'status.post-production',
    completed: 'status.completed',
    upcoming: 'status.upcoming',
  };
  return map[status] ?? 'status.in-development';
}
