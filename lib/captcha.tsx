import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

const g = globalThis as unknown as { __captchaSecret?: string }
// Prefer a configured secret; otherwise use a per-process random key so nothing predictable is ever shipped.
g.__captchaSecret ??= process.env.CAPTCHA_SECRET || randomBytes(32).toString('hex')

export const CAPTCHA_COOKIE = 'lh_captcha'
export const CAPTCHA_TTL_SECONDS = 600

function sign(code: string, exp: number) {
  return createHmac('sha256', g.__captchaSecret as string).update(`${code}:${exp}`).digest('hex')
}

export function createChallenge() {
  const code = String(Math.floor(Math.random() * 10000)).padStart(4, '0')
  const exp = Math.floor(Date.now() / 1000) + CAPTCHA_TTL_SECONDS
  return { code, token: `${exp}.${sign(code, exp)}` }
}

export function verifyChallenge(token: string | undefined, answer: string) {
  if (!token || !/^\d{4}$/.test(answer)) return false
  const [expRaw, mac] = token.split('.')
  const exp = Number(expRaw)
  if (!exp || !mac || exp < Math.floor(Date.now() / 1000)) return false
  const expected = Buffer.from(sign(answer, exp))
  const given = Buffer.from(mac)
  return expected.length === given.length && timingSafeEqual(expected, given)
}

export function renderCaptchaSvg(code: string) {
  const colors = ['#0F172A', '#0010CE', '#B45309']
  const digits = code
    .split('')
    .map((d, i) => {
      const x = 22 + i * 32
      const y = 38 + Math.round((Math.random() - 0.5) * 8)
      const rot = Math.round((Math.random() - 0.5) * 36)
      return `<text x="${x}" y="${y}" font-family="monospace" font-size="30" font-weight="700" fill="${colors[i % 3]}" transform="rotate(${rot} ${x} ${y})">${d}</text>`
    })
    .join('')
  const lines = Array.from({ length: 5 })
    .map(() => {
      const y1 = Math.round(Math.random() * 56)
      const y2 = Math.round(Math.random() * 56)
      return `<line x1="0" y1="${y1}" x2="160" y2="${y2}" stroke="#94a3b8" stroke-width="1" opacity="0.7"/>`
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="56" viewBox="0 0 160 56"><rect width="160" height="56" fill="#F6F5F2"/>${lines}${digits}</svg>`
}
