import { NextResponse } from 'next/server'
import { CAPTCHA_COOKIE, CAPTCHA_TTL_SECONDS, createChallenge, renderCaptchaSvg } from '@/lib/captcha'

export const dynamic = 'force-dynamic'

export async function GET() {
  const { code, token } = createChallenge()
  const res = new NextResponse(renderCaptchaSvg(code), {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'no-store, max-age=0',
    },
  })
  res.cookies.set(CAPTCHA_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: CAPTCHA_TTL_SECONDS,
  })
  return res
}
