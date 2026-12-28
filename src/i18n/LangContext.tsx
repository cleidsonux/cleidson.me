import { LANG, pathIn, rememberLang } from './lang';
import { translations, type Lang } from './translations';

/** Texto do dicionário no idioma do endereço. */
const t = (key: string): string => translations[LANG][key] ?? translations.pt[key] ?? key;

const setLang = (lang: Lang) => {
  const next = lang === 'en' ? 'en' : 'pt';
  rememberLang(next);
  window.location.assign(pathIn(next, '/'));
};

const text = { lang: LANG, t, setLang };

export const useT = () => text;
