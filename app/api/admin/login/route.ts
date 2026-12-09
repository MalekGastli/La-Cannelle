import { NextResponse } from 'next/server'
import { signToken } from '@/lib/auth'

export async function POST(req: Request) {
  let body: any = null
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 })
  }

  const email = String(body?.login ?? body?.email ?? '').trim()
  const password = String(body?.password ?? '')
  if (!email || !password) {
    return NextResponse.json({ ok: false, error: 'Email and password required' }, { status: 400 })
  }

  if (email !== 'demo@eclat-traiteur.com' || password !== 'demo2026') {
    return NextResponse.json({ ok: false, error: 'Invalid credentials' }, { status: 401 })
  }

  const token = await signToken({ sub: 'demo', email, role: 'ADMIN', name: 'Admin Démo' })

  const isSecure = req.headers.get('x-forwarded-proto') === 'https' || new URL(req.url).protocol === 'https:'
  const res = NextResponse.json({ ok: true })
  res.cookies.set('admin_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecure,
    path: '/',
    maxAge: 60 * 60 * 24,
  })
  res.cookies.set('admin_hint', '1', {
    httpOnly: false,
    sameSite: 'lax',
    secure: isSecure,
    path: '/',
    maxAge: 60 * 60 * 24,
  })
  return res
}
