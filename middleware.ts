import { NextRequest, NextResponse } from 'next/server'
import { protectPreviewResponse } from './lib/site-content/preview-protection'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from './lib/service-status'
import { evaluateHostSeoDecision, resolveCanonicalFormalHost } from './lib/seo-host-guard'
import { SESSION_COOKIE } from './lib/admin-session'

const PREVIEW_COOKIE = '__Host-hq-site-preview'
const ADMIN_TENANT_COOKIE = 'hq_tenant_id'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasPreviewCookie = request.cookies.has(PREVIEW_COOKIE)

  const isAdminAuthRoute =
    pathname === '/admin/login' ||
    pathname.startsWith('/admin/login/') ||
    pathname === '/admin/logout' ||
    pathname.startsWith('/admin/logout/')

  if (!isAdminAuthRoute && (pathname === '/admin' || pathname.startsWith('/admin/'))) {
    const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value)
    const hasTenant = Boolean(request.cookies.get(ADMIN_TENANT_COOKIE)?.value)
    if (!hasSession || !hasTenant) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = '/admin/login'
      loginUrl.searchParams.set('reason', 'unauthorized')
      return NextResponse.redirect(loginUrl)
    }
  }

  const canonicalHost = resolveCanonicalFormalHost(process.env.NEXT_PUBLIC_CANONICAL_HOST)
  const requestHost = request.headers.get('x-forwarded-host') || request.headers.get('host')
  const seoDecision = evaluateHostSeoDecision({
    requestHost,
    canonicalHost,
    pathname,
    method: request.method,
  })

  if (seoDecision.action === 'redirect_permanent' && seoDecision.targetHost) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.protocol = 'https:'
    redirectUrl.hostname = seoDecision.targetHost
    redirectUrl.port = ''
    const redir = NextResponse.redirect(redirectUrl, 308)
    for (const [k, v] of Object.entries(seoDecision.headers)) redir.headers.set(k, v)
    return redir
  }

  if (!isServiceGuardExcludedPath(pathname) && !(await isWebsiteServiceAvailable(request))) {
    const rewrite = NextResponse.rewrite(new URL('/service-expired', request.url))
    protectPreviewResponse(rewrite.headers, hasPreviewCookie)
    return rewrite
  }

  const response = NextResponse.next()
  for (const [k, v] of Object.entries(seoDecision.headers)) response.headers.set(k, v)
  protectPreviewResponse(response.headers, hasPreviewCookie)
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
