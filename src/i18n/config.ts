export const defaultLocale = 'en';

export function getInitialLocale(): string {
  if (typeof navigator === 'undefined') {
    return defaultLocale;
  }
  const short = navigator.language.slice(0, 2);
  return short === defaultLocale ? short : defaultLocale;
}
