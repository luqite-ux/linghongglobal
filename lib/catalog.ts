import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { unstable_cache } from 'next/cache'
import { ASSETS, CATEGORIES, COMPANY, PRODUCTS } from '@/lib/site-data'
import { getSiteContent } from '@/lib/site-content/site-content'
import type { SiteSnapshot } from '@/lib/site-content/transport'

const R2_PROD = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linghongglobal/prod'

export const FALLBACK_CAPABILITY_GALLERIES = {
  factory: [
    `${R2_PROD}/capability-factory__p03_img06_IM84.webp`,
    `${R2_PROD}/capability-factory__p09_img01_IM228.webp`,
    `${R2_PROD}/capability-factory__p09_img02_IM229.webp`,
    `${R2_PROD}/capability-factory__p10_img01_IM232.webp`,
    `${R2_PROD}/capability-factory__p10_img02_IM233.webp`,
    `${R2_PROD}/capability-factory__p11_img01_IM236.webp`,
    `${R2_PROD}/capability-factory__p11_img02_IM237.webp`,
    `${R2_PROD}/capability-factory__p12_img01_IM241.webp`,
    `${R2_PROD}/capability-factory__p12_img02_IM242.webp`,
  ],
  equipment: [
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linghongglobal/facility/robotic-press-line-goanwin.webp',
    `${R2_PROD}/capability-equipment__p13_img01_IM245.webp`,
    `${R2_PROD}/capability-equipment__p13_img02_IM246.webp`,
    `${R2_PROD}/capability-equipment__p13_img03_IM247.webp`,
    `${R2_PROD}/capability-equipment__p13_img04_IM248.webp`,
    `${R2_PROD}/capability-equipment__p13_img05_IM249.webp`,
    `${R2_PROD}/capability-equipment__p13_img06_IM250.webp`,
  ],
  tooling: [
    `${R2_PROD}/capability-tooling__p14_img01_IM253-trim.webp`,
    `${R2_PROD}/capability-tooling__p14_img02_IM254.webp`,
    `${R2_PROD}/capability-tooling__p14_img03_IM255.webp`,
    `${R2_PROD}/capability-tooling__p14_img04_IM256.webp`,
    `${R2_PROD}/capability-tooling__p14_img05_IM257.webp`,
    `${R2_PROD}/capability-tooling__p14_img06_IM258.webp`,
    `${R2_PROD}/capability-tooling__p14_img07_IM259.webp`,
    `${R2_PROD}/capability-tooling__p14_img09_IM261.webp`,
    `${R2_PROD}/capability-tooling__p14_img10_IM262.webp`,
  ],
  qc: [
    `${R2_PROD}/capability-qc_equipment__p24_img02_IM385.webp`,
    `${R2_PROD}/capability-qc_equipment__p24_img03_IM386.webp`,
    `${R2_PROD}/capability-qc_equipment__p24_img04_IM387.webp`,
    `${R2_PROD}/capability-qc_equipment__p24_img05_IM388.webp`,
    `${R2_PROD}/capability-qc_equipment__p24_img06_IM390.webp`,
    `${R2_PROD}/capability-qc_equipment__p24_img07_IM391.webp`,
    `${R2_PROD}/capability-qc_equipment__p24_img08_IM392.webp`,
  ],
} as const

export const LEGACY_PRODUCT_SLUG_MAP: Record<string, string> = {
  'dual-color-bdu-pdu-busbars': 'bdu-pdu-dual-color-busbar',
  'insert-molded-bdu-pdu-ccs-busbar-assemblies': 'insert-molded-bdu-pdu-ccs-busbar',
  'precision-bare-copper-busbars': 'precision-bare-copper-busbar',
  'ev-battery-tray-underbody-stampings': 'battery-tray-underbody-stampings',
  'four-door-two-lid-hinges-latches': 'door-hood-trunk-hinge-latches',
  'stamped-welded-door-hinge-mounting-brackets': 'welded-hinge-mounting-brackets',
  'home-appliance-enclosure-stampings': 'appliance-enclosure-shield-stampings',
}

export const LEGACY_CATEGORY_SLUG_MAP: Record<string, string> = {
  'electrode-collectors': 'electrode-collector-parts',
  'automotive-stampings': 'automotive-seat-body-stampings',
  'precision-hardware': 'precision-hardware-appliance-stampings',
}

export type CategoryRecord = {
  id?: string
  slug: string
  name: string
  short: string
  description: string
  sortOrder: number
}

export type ProductRecord = {
  id?: string
  slug: string
  categorySlug: string
  categoryName: string
  name: string
  overview: string
  description: string
  features: string[]
  applications: string[]
  advantages: string[]
  specs: [string, string][]
  image: string
  gallery: string[]
  moq: string
  sampleLeadTime: string
  massProductionLeadTime: string
  seoTitle: string | null
  seoDescription: string | null
  sortOrder: number
}

export type ArticleRecord = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featuredImage: string | null
  seoTitle: string | null
  seoDescription: string | null
  seoKeywords: string[] | null
  publishedAt: string | null
  createdAt: string
  sortOrder: number
}

export type TenantPublicData = {
  id: string
  name: string
  domain: string
  defaultLanguage: string
  supportedLanguages: string[]
  brandColor: string
  logoUrl: string
  faviconUrl: string
  contactEmail: string
  contactPhone: string
  mobilePhone: string
  fax: string
  address: string
  addressShort: string
  legalName: string
  brandName: string
  uscc: string
  establishedDate: string
  heritageYear: string
  siteTitle: string
  siteTagline: string
  siteDescription: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string[]
  bannerUrls: string[]
  facilityStampingUrl: string
  facilityPressLineUrl: string
  facilityMetrologyUrl: string
  factoryGallery: string[]
  equipmentGallery: string[]
  toolingGallery: string[]
  qcGallery: string[]
  certCnUrl: string
  certEnUrl: string
}

const CATEGORY_SHORT_LABELS: Record<string, string> = {
  'new-energy-busbars': 'EV/ESS Busbars',
  'electrode-collector-parts': 'Electrode Collectors',
  'automotive-seat-body-stampings': 'Automotive Stampings',
  'precision-hardware-appliance-stampings': 'Precision Hardware',
}

function getTenantId(): string {
  return process.env.NEXT_PUBLIC_TENANT_ID?.trim() || ''
}

function createServerDb() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim()
  if (!url || !key) return null
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

export function resolveSiteBaseUrl(domain = 'linghongglobal.com'): string {
  const raw = process.env.NEXT_PUBLIC_CANONICAL_HOST?.trim() || domain || 'linghongglobal.com'
  return raw.startsWith('http') ? raw.replace(/\/+$/, '') : `https://${raw.replace(/\/+$/, '')}`
}

export function pickI18nText(
  i18nMap: Record<string, unknown> | null | undefined,
  locale: string,
  defaultLocale = 'en',
  fallback = '',
): string {
  if (i18nMap && typeof i18nMap === 'object') {
    for (const candidate of [locale, defaultLocale, 'en', ...Object.keys(i18nMap)]) {
      const val = i18nMap[candidate]
      if (typeof val === 'string' && val.trim()) return val.trim()
    }
  }
  return fallback
}

export function pickI18nArray(
  i18nMap: Record<string, unknown> | null | undefined,
  locale: string,
  defaultLocale = 'en',
  fallback: string[] = [],
): string[] {
  if (i18nMap && typeof i18nMap === 'object') {
    for (const candidate of [locale, defaultLocale, 'en', ...Object.keys(i18nMap)]) {
      const val = i18nMap[candidate]
      if (Array.isArray(val) && val.length > 0) {
        return val.map(String).filter(Boolean)
      }
    }
  }
  return fallback
}

function formatSpecLabel(rawKey: string): string {
  const clean = rawKey.replace(/_/g, ' ').trim()
  return clean.charAt(0).toUpperCase() + clean.slice(1)
}

export const getTenantSiteData = unstable_cache(
  async (locale = 'en'): Promise<TenantPublicData> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    const fallback: TenantPublicData = {
      id: tenantId,
      name: 'linghongglobal',
      domain: 'linghongglobal.com',
      defaultLanguage: 'en',
      supportedLanguages: ['en'],
      brandColor: '#0010ce',
      logoUrl: ASSETS.logo,
      faviconUrl: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/linghongglobal/brand/favicon-32.png',
      contactEmail: COMPANY.email,
      contactPhone: COMPANY.tel,
      mobilePhone: COMPANY.mobile,
      fax: COMPANY.fax,
      address: COMPANY.address,
      addressShort: 'Kunshan EDZ, Suzhou, Jiangsu, China',
      legalName: COMPANY.name,
      brandName: 'Kunshan Linghong Hardware',
      uscc: '91320583MA1MT2W14L',
      establishedDate: 'August 23, 2016',
      heritageYear: '2009',
      siteTitle: 'Kunshan Linghong Hardware | Precision Metal Stamping & EV Busbars',
      siteTagline: 'Precision Metal Stampings, Progressive Dies & EV/ESS Copper Busbars',
      siteDescription:
        'Direct manufacturer in Kunshan, China: precision metal stampings, in-house progressive dies, automotive seat/hinge/battery tray parts, and insulated EV/ESS copper busbar assemblies. IATF 16949:2016 registered.',
      seoTitle: 'Kunshan Linghong Hardware | Metal Stamping & EV Busbars',
      seoDescription:
        'Direct metal stamping & insulated EV/ESS copper busbar factory in Kunshan, China. 250T-600T presses, progressive dies, IATF 16949:2016.',
      seoKeywords: [
        'EV copper busbar',
        'insulated copper busbar',
        'metal stamping manufacturer China',
        'progressive die stamping',
        'automotive seat stamping',
        'IATF 16949 stamping',
      ],
      bannerUrls: [ASSETS.banner1, ASSETS.banner2, ASSETS.banner3],
      facilityStampingUrl: ASSETS.facilityStamping,
      facilityPressLineUrl: ASSETS.facilityPressLine,
      facilityMetrologyUrl: ASSETS.facilityMetrology,
      factoryGallery: [...FALLBACK_CAPABILITY_GALLERIES.factory],
      equipmentGallery: [...FALLBACK_CAPABILITY_GALLERIES.equipment],
      toolingGallery: [...FALLBACK_CAPABILITY_GALLERIES.tooling],
      qcGallery: [...FALLBACK_CAPABILITY_GALLERIES.qc],
      certCnUrl: ASSETS.certCn,
      certEnUrl: ASSETS.certEn,
    }

    if (!tenantId || !db) return fallback

    const { data, error } = await db
      .from('tenants')
      .select(
        'id,name,domain,default_language,supported_languages,brand_color,logo_url,favicon_url,public_contact_email,contact_email,contact_phone,contact_address_short,contact_address_i18n,site_title_i18n,site_tagline_i18n,site_description_i18n,seo_title_i18n,seo_description_i18n,seo_keywords_i18n,extra_settings',
      )
      .eq('id', tenantId)
      .maybeSingle()

    if (error || !data) return fallback
    const defLang = String(data.default_language || 'en')
    const extra = (data.extra_settings && typeof data.extra_settings === 'object' ? data.extra_settings : {}) as Record<
      string,
      unknown
    >
    const assets = (extra.site_assets && typeof extra.site_assets === 'object' ? extra.site_assets : {}) as Record<
      string,
      unknown
    >
    const certs = (assets.certificates && typeof assets.certificates === 'object' ? assets.certificates : {}) as Record<
      string,
      unknown
    >

    return {
      id: String(data.id),
      name: String(data.name || fallback.name),
      domain: String(data.domain || fallback.domain),
      defaultLanguage: defLang,
      supportedLanguages: Array.isArray(data.supported_languages) ? data.supported_languages.map(String) : ['en'],
      brandColor: String(data.brand_color || fallback.brandColor),
      logoUrl: typeof data.logo_url === 'string' && data.logo_url.trim() ? data.logo_url.trim() : fallback.logoUrl,
      faviconUrl: typeof data.favicon_url === 'string' && data.favicon_url.trim() ? data.favicon_url.trim() : fallback.faviconUrl,
      contactEmail: String(data.public_contact_email || data.contact_email || fallback.contactEmail),
      contactPhone: String(data.contact_phone || extra.tel || fallback.contactPhone),
      mobilePhone: typeof extra.mobile === 'string' && extra.mobile.trim() ? extra.mobile.trim() : fallback.mobilePhone,
      fax: typeof extra.fax === 'string' && extra.fax.trim() ? extra.fax.trim() : fallback.fax,
      address: pickI18nText(data.contact_address_i18n as Record<string, unknown>, locale, defLang, fallback.address),
      addressShort: typeof data.contact_address_short === 'string' && data.contact_address_short.trim()
        ? data.contact_address_short.trim()
        : fallback.addressShort,
      legalName: typeof extra.official_english_name === 'string' && extra.official_english_name.trim()
        ? extra.official_english_name.trim()
        : fallback.legalName,
      brandName: fallback.brandName,
      uscc: fallback.uscc,
      establishedDate: fallback.establishedDate,
      heritageYear: fallback.heritageYear,
      siteTitle: pickI18nText(data.site_title_i18n as Record<string, unknown>, locale, defLang, fallback.siteTitle),
      siteTagline: pickI18nText(data.site_tagline_i18n as Record<string, unknown>, locale, defLang, fallback.siteTagline),
      siteDescription: pickI18nText(data.site_description_i18n as Record<string, unknown>, locale, defLang, fallback.siteDescription),
      seoTitle: pickI18nText(data.seo_title_i18n as Record<string, unknown>, locale, defLang, fallback.seoTitle),
      seoDescription: pickI18nText(data.seo_description_i18n as Record<string, unknown>, locale, defLang, fallback.seoDescription),
      seoKeywords: pickI18nArray(data.seo_keywords_i18n as Record<string, unknown>, locale, defLang, fallback.seoKeywords),
      bannerUrls: Array.isArray(assets.banners) && assets.banners.length > 0 ? assets.banners.map(String) : fallback.bannerUrls,
      facilityStampingUrl: typeof assets.facilityStamping === 'string' && assets.facilityStamping.trim() ? assets.facilityStamping.trim() : fallback.facilityStampingUrl,
      facilityPressLineUrl: typeof assets.facilityPressLine === 'string' && assets.facilityPressLine.trim() ? assets.facilityPressLine.trim() : fallback.facilityPressLineUrl,
      facilityMetrologyUrl: typeof assets.facilityMetrology === 'string' && assets.facilityMetrology.trim() ? assets.facilityMetrology.trim() : fallback.facilityMetrologyUrl,
      factoryGallery: Array.isArray(assets.factory) && assets.factory.length > 0 ? assets.factory.map(String) : fallback.factoryGallery,
      equipmentGallery: Array.isArray(assets.equipment) && assets.equipment.length > 0 ? assets.equipment.map(String) : fallback.equipmentGallery,
      toolingGallery: Array.isArray(assets.tooling) && assets.tooling.length > 0 ? assets.tooling.map(String) : fallback.toolingGallery,
      qcGallery: Array.isArray(assets.qc) && assets.qc.length > 0 ? assets.qc.map(String) : fallback.qcGallery,
      certCnUrl: typeof certs.cn === 'string' && certs.cn ? certs.cn : fallback.certCnUrl,
      certEnUrl: typeof certs.en === 'string' && certs.en ? certs.en : fallback.certEnUrl,
    }
  },
  ['linghong-tenant-v2'],
  { revalidate: 60, tags: ['site-content', 'products', 'categories'] },
)

export const getBackendCategories = unstable_cache(
  async (locale = 'en'): Promise<CategoryRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    const fallback: CategoryRecord[] = CATEGORIES.map((c, idx) => {
      const slug = LEGACY_CATEGORY_SLUG_MAP[c.key] ?? c.key
      return { slug, name: c.name, short: c.short, description: c.description, sortOrder: idx + 1 }
    })
    if (!tenantId || !db) return fallback

    const { data, error } = await db
      .from('product_categories')
      .select('id,slug,name,name_en,name_i18n,description,description_en,description_i18n,sort_order')
      .eq('tenant_id', tenantId)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true })

    if (error || !data || data.length === 0) return fallback

    return data.map((row) => {
      const slug = String(row.slug)
      return {
        id: String(row.id),
        slug,
        name: pickI18nText(row.name_i18n as Record<string, unknown>, locale, 'en', String(row.name_en || row.name)),
        short: CATEGORY_SHORT_LABELS[slug] ?? pickI18nText(row.name_i18n as Record<string, unknown>, locale, 'en', String(row.name)),
        description: pickI18nText(
          row.description_i18n as Record<string, unknown>,
          locale,
          'en',
          String(row.description_en || row.description || ''),
        ),
        sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
      }
    })
  },
  ['linghong-categories-v1'],
  { revalidate: 60, tags: ['categories'] },
)

export const getBackendProducts = unstable_cache(
  async (locale = 'en'): Promise<ProductRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) {
      return PRODUCTS.map((p, idx) => {
        const slug = LEGACY_PRODUCT_SLUG_MAP[p.slug] ?? p.slug
        const categorySlug = LEGACY_CATEGORY_SLUG_MAP[p.category] ?? p.category
        return {
          slug,
          categorySlug,
          categoryName: CATEGORY_SHORT_LABELS[categorySlug] ?? 'Products',
          name: p.name,
          overview: p.summary,
          description: p.summary,
          features: [],
          applications: [],
          advantages: [],
          specs: p.specs,
          image: p.image,
          gallery: [p.image].filter(Boolean),
          moq: '2,000 pcs',
          sampleLeadTime: '20-25 days',
          massProductionLeadTime: '20 days',
          seoTitle: null,
          seoDescription: null,
          sortOrder: idx + 1,
        }
      })
    }

    const [{ data, error }, categories] = await Promise.all([
      db
        .from('products')
        .select(
          'id,slug,category,category_slug,name,name_en,name_i18n,overview,overview_en,overview_i18n,description,description_en,description_i18n,features,features_i18n,applications,applications_i18n,advantages,advantages_i18n,specs,image_url,extra_data,sort_order',
        )
        .eq('tenant_id', tenantId)
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('id', { ascending: true }),
      getBackendCategories(locale),
    ])

    if (error || !data) return []

    const catNameMap = new Map(categories.map((c) => [c.slug, c.name]))
    return data.map((row) => {
      const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, unknown>
      const specsRaw = (row.specs && typeof row.specs === 'object' ? row.specs : {}) as Record<string, unknown>
      const specs: [string, string][] = Object.entries(specsRaw).map(([k, v]) => [formatSpecLabel(k), String(v ?? '')])
      const catSlug = String(row.category_slug || row.category || 'new-energy-busbars')
      const gallery = Array.isArray(extra.images) && extra.images.length > 0
        ? extra.images.map(String).filter(Boolean)
        : (typeof row.image_url === 'string' && row.image_url ? [row.image_url] : [])
      const seoTitleMap = (extra.seo_title_i18n && typeof extra.seo_title_i18n === 'object' ? extra.seo_title_i18n : null) as Record<string, unknown> | null
      const seoDescMap = (extra.seo_description_i18n && typeof extra.seo_description_i18n === 'object' ? extra.seo_description_i18n : null) as Record<string, unknown> | null

      return {
        id: String(row.id),
        slug: String(row.slug),
        categorySlug: catSlug,
        categoryName: catNameMap.get(catSlug) || CATEGORY_SHORT_LABELS[catSlug] || catSlug,
        name: pickI18nText(row.name_i18n as Record<string, unknown>, locale, 'en', String(row.name_en || row.name)),
        overview: pickI18nText(row.overview_i18n as Record<string, unknown>, locale, 'en', String(row.overview_en || row.overview || '')),
        description: pickI18nText(row.description_i18n as Record<string, unknown>, locale, 'en', String(row.description_en || row.description || '')),
        features: pickI18nArray(row.features_i18n as Record<string, unknown>, locale, 'en', Array.isArray(row.features) ? row.features.map(String) : []),
        applications: pickI18nArray(row.applications_i18n as Record<string, unknown>, locale, 'en', Array.isArray(row.applications) ? row.applications.map(String) : []),
        advantages: pickI18nArray(row.advantages_i18n as Record<string, unknown>, locale, 'en', Array.isArray(row.advantages) ? row.advantages.map(String) : []),
        specs,
        image: typeof row.image_url === 'string' && row.image_url.trim() ? row.image_url.trim() : (gallery[0] || ''),
        gallery,
        moq: typeof extra.moq === 'string' && extra.moq ? extra.moq : '2,000 pcs',
        sampleLeadTime: typeof extra.sample_lead_time === 'string' && extra.sample_lead_time ? extra.sample_lead_time : '20-25 days',
        massProductionLeadTime: typeof extra.mass_production_lead_time === 'string' && extra.mass_production_lead_time ? extra.mass_production_lead_time : '20 days',
        seoTitle: pickI18nText(seoTitleMap, locale, 'en', '') || null,
        seoDescription: pickI18nText(seoDescMap, locale, 'en', '') || null,
        sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
      }
    })
  },
  ['linghong-products-v2'],
  { revalidate: 60, tags: ['products'] },
)

export async function getBackendProductBySlug(slug: string, locale = 'en'): Promise<ProductRecord | null> {
  const products = await getBackendProducts(locale)
  return products.find((p) => p.slug === slug) ?? null
}

export const getPublishedArticles = unstable_cache(
  async (locale = 'en'): Promise<ArticleRecord[]> => {
    const tenantId = getTenantId()
    const db = createServerDb()
    if (!tenantId || !db) return []

    const { data, error } = await db
      .from('articles')
      .select(
        'id,slug,title,title_en,title_i18n,excerpt,excerpt_en,excerpt_i18n,content,content_en,content_i18n,featured_image,seo_title,seo_description,seo_keywords,published_at,created_at,sort_order',
      )
      .eq('tenant_id', tenantId)
      .eq('is_published', true)
      .is('archived_at', null)
      .order('sort_order', { ascending: true })
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('id', { ascending: true })

    if (error || !data) return []

    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      title: pickI18nText(row.title_i18n as Record<string, unknown>, locale, 'en', String(row.title_en || row.title)),
      excerpt: pickI18nText(row.excerpt_i18n as Record<string, unknown>, locale, 'en', String(row.excerpt_en || row.excerpt || '')),
      content: pickI18nText(row.content_i18n as Record<string, unknown>, locale, 'en', String(row.content_en || row.content || '')),
      featuredImage: typeof row.featured_image === 'string' && row.featured_image ? row.featured_image : null,
      seoTitle: typeof row.seo_title === 'string' && row.seo_title ? row.seo_title : null,
      seoDescription: typeof row.seo_description === 'string' && row.seo_description ? row.seo_description : null,
      seoKeywords: Array.isArray(row.seo_keywords) ? row.seo_keywords.map(String) : null,
      publishedAt: row.published_at ? String(row.published_at) : null,
      createdAt: String(row.created_at),
      sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
    }))
  },
  ['linghong-articles-v1'],
  { revalidate: 60, tags: ['articles'] },
)

export async function getPublishedArticleBySlug(slug: string, locale = 'en'): Promise<ArticleRecord | null> {
  const articles = await getPublishedArticles(locale)
  return articles.find((a) => a.slug === slug) ?? null
}

export async function getSafeSiteContent(locale = 'en'): Promise<SiteSnapshot | null> {
  try {
    return await getSiteContent(locale)
  } catch {
    return null
  }
}

export function buildBoundedSeoTitle(rawTitle: string, brandSuffix = 'Linghong', maxLen = 65): string {
  const clean = rawTitle
    .replace(/\s*\|\s*(?:Kunshan\s+)?Linghong(?:\s+Hardware(?:\s+Co\.,?\s*Ltd\.?)?)?\s*$/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!clean) return `Kunshan Linghong | Stamping & EV Busbars`
  const suffix = ` | ${brandSuffix}`
  if (clean.length + suffix.length <= maxLen) return `${clean}${suffix}`
  const budget = Math.max(20, maxLen - suffix.length)
  const slice = clean.slice(0, budget)
  const cut = slice.lastIndexOf(' ')
  const trimmed = (cut > 18 ? slice.slice(0, cut) : slice).replace(/[\s,&/+-]+$/, '')
  return `${trimmed}${suffix}`
}

export function buildBoundedSeoDescription(rawText: string, maxLen = 152): string {
  const clean = rawText.replace(/\s+/g, ' ').trim()
  if (!clean || clean.length <= maxLen) return clean
  const slice = clean.slice(0, maxLen - 1)
  const cut = slice.lastIndexOf(' ')
  const trimmed = (cut > 60 ? slice.slice(0, cut) : slice).replace(/[\s,.;:-]+$/, '')
  return `${trimmed}.`
}
