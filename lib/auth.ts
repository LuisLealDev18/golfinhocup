import { cookies } from 'next/headers'

const COOKIE_NAME = 'golfinhos_admin'

// Simple token derived from the admin password. Not meant to be cryptographically
// strong — it just proves the visitor knew the password without storing it raw.
function sessionToken() {
  const password = process.env.ADMIN_PASSWORD ?? ''
  return Buffer.from(`golfinhos:${password}`).toString('base64')
}

export function checkPassword(password: string) {
  const expected = process.env.ADMIN_PASSWORD ?? ''
  return expected.length > 0 && password === expected
}

export async function createAdminSession() {
  const store = await cookies()
  store.set(COOKIE_NAME, sessionToken(), {
    httpOnly: true,
    sameSite: 'none',
    secure: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
}

export async function destroyAdminSession() {
  const store = await cookies()
  store.delete(COOKIE_NAME)
}

export async function isAdmin() {
  const store = await cookies()
  const token = store.get(COOKIE_NAME)?.value
  return Boolean(token) && token === sessionToken()
}
