# Kunshan Linghong Hardware (`linghongglobal.com`) Content Maintenance Scope

- **Tenant ID**: `07765722-a5f3-4692-baf9-a545670e4dfd`
- **Formal Domain**: `linghongglobal.com`
- **Admin Portal Login**: `/admin/login` (`info@linghongglobal.com`)

## Managed Dynamic Data Sources
1. **Site Identity & Contact Settings (`supabase.tenants`)**:
   - Site title, tagline, description, SEO title/description/keywords, contact email (`info@linghongglobal.com`), tel (`+86-512-55252615`), mobile (`+86-13306260776`), fax (`+86-512-55388608`), address (`contact_address_i18n`), logo (`brand/logo.png`), favicon (`brand/favicon-32.png` + `icon-192.png`), banners, factory/equipment/tooling/QC galleries, and IATF 16949:2016 EN/CN certificates stored in `extra_settings.site_assets`.
   - Consumed live by `app/layout.tsx`, `HeroCarousel`, `SiteHeader`, `SiteFooter`, `CapabilitiesSection`, `CertificatesSection`, `ContactSection`, `app/about/page.tsx`, and JSON-LD `Organization`/`WebSite` schemas.
2. **Product Categories & Series (`supabase.product_categories`, `supabase.products`)**:
   - 4 active product categories (`new-energy-busbars`, `electrode-collector-parts`, `automotive-seat-body-stampings`, `precision-hardware-appliance-stampings`).
   - 12 active product series (`75` verified R2 WebP photos in `extra_data.images`, technical `specs`, `features_i18n`, `applications_i18n`, `advantages_i18n`, MOQ `2,000 pcs`, sample `20-25 days`, mass production `20 days`).
   - Consumed live by `/` `ProductShowcase`, `/products`, `/products/[slug]`, `/sitemap.xml`, `BreadcrumbList` & `Product` schemas.
   - Multi-language `*_i18n` fields & `/[locale]/*` extensible routes enabled cleanly without changing schema (`supported_languages = ['en']` initially; ready for DeepSeek one-click translation).
3. **News & Technical Articles (`supabase.articles`)**:
   - Published news articles sorted by `sort_order ASC, published_at DESC NULLS LAST, id ASC`, rendered on `/`, `/news`, `/news/[slug]`, and `/sitemap.xml` with `Article` + `BreadcrumbList` schemas.
4. **Structured Page Copy & Responsive Typography (`site_content_definitions` + `site_content_drafts` + published versions)**:
   - Schema v1 registered for `home.header`, `home.hero`, `home.showcase`, `home.capabilities`, `home.contact_block`, `home.seo` covering all 5 required typography groups (`navigation`, `banner`, `heading`, `subtitle`, `body`).
   - Draft preview isolation (`__Host-hq-site-preview` + Next.js `draftMode()`) keeps public Edge ISR cache clean while allowing customer draft preview & exit.
5. **Buyer Inquiries (`supabase.inquiries` via `/api/inquiries`)**:
   - All RFQ entry points (`#home-rfq`, `#contact-rfq`, `#product-rfq`) use independent 4-character HMAC-signed CAPTCHA challenges (`/api/captcha`, `inquiry_captcha_challenges`), atomic consumption (`consume_inquiry_captcha_challenge`), server-side validation before insert, and non-blocking admin notification (`/api/inquiries/notify`) followed by `/thank-you/` conversion tracking (`generate_lead`, `thank_you_view`).
