import type { TenantPublicData } from './catalog'

export function isLocaleEnabled(tenant: Pick<TenantPublicData, 'defaultLanguage' | 'supportedLanguages'>, rawLocale: string): boolean {
  const norm = rawLocale.trim().toLowerCase()
  return Boolean(norm && norm !== tenant.defaultLanguage && tenant.supportedLanguages.includes(norm))
}

export function buildHreflangAlternates(
  baseUrl: string,
  path: string,
  tenant: Pick<TenantPublicData, 'defaultLanguage' | 'supportedLanguages'>,
): Record<string, string> {
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  const suffix = cleanPath === '/' ? '' : cleanPath
  const languages: Record<string, string> = {
    [tenant.defaultLanguage]: `${baseUrl}${cleanPath}`,
    'x-default': `${baseUrl}${cleanPath}`,
  }
  for (const lang of tenant.supportedLanguages) {
    if (lang !== tenant.defaultLanguage) {
      languages[lang] = `${baseUrl}/${lang}${suffix}`
    }
  }
  return languages
}
