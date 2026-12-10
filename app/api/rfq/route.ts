import { NextResponse } from 'next/server'
import { CAPTCHA_COOKIE, verifyChallenge } from '@/lib/captcha'

export const dynamic = 'force-dynamic'

const LIMITS = { name: 120, company: 160, email: 200, phone: 40, country: 80, spec: 600, quantity: 80, message: 3000 }
type Field = keyof typeof LIMITS

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }

  const clean = {} as Record<Field, string>
  for (const key of Object.keys(LIMITS) as Field[]) {
    const raw = typeof body[key] === 'string' ? (body[key] as string).trim() : ''
    if (raw.length > LIMITS[key]) {
      return NextResponse.json({ ok: false, error: `The ${key} field is too long.` }, { status: 400 })
    }
    clean[key] = raw
  }

  if (!clean.name || !clean.company || !clean.message) {
    return NextResponse.json({ ok: false, error: 'Name, company and message are required.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 })
  }

  const cookieHeader = req.headers.get('cookie') ?? ''
  const token = cookieHeader
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${CAPTCHA_COOKIE}=`))
    ?.slice(CAPTCHA_COOKIE.length + 1)
  const answer = typeof body.captcha === 'string' ? body.captcha.trim() : ''
  if (!verifyChallenge(token, answer)) {
    return NextResponse.json({ ok: false, error: 'The verification code is incorrect. Please try again.' }, { status: 400 })
  }

  // Delivery hook: connect an email provider or CRM here to forward `clean` to info@linghongglobal.com.
  console.log('[rfq] inquiry accepted from', clean.company)

  const res = NextResponse.json({ ok: true })
  res.cookies.set(CAPTCHA_COOKIE, '', { path: '/', maxAge: 0 })
  return res
}
