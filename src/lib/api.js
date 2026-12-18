/* Talking to the rate-board API (the backend/ app).
   The address comes from VITE_API_URL so the live site can point somewhere
   other than localhost without a code change. See frontend/.env.example. */

export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '')

const TOKEN_KEY = 'kj_admin_token'

/* sessionStorage, not localStorage: closing the tab signs the admin out, and a
   shared counter machine does not keep the session for the next person. Every
   access is guarded — private windows and blocked site data make these throw. */
export const adminToken = {
  get() {
    try {
      return sessionStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  },
  set(value) {
    try {
      sessionStorage.setItem(TOKEN_KEY, value)
    } catch {
      /* the session simply will not survive a reload */
    }
  },
  clear() {
    try {
      sessionStorage.removeItem(TOKEN_KEY)
    } catch {
      /* nothing to do */
    }
  },
}

export class ApiError extends Error {
  constructor(message, { status, errors } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

/** fetch + JSON + a readable error, with the admin token attached when we hold one. */
export async function apiFetch(path, { auth = false, ...options } = {}) {
  const headers = { ...(options.headers || {}) }
  if (options.body) headers['Content-Type'] = 'application/json'

  if (auth) {
    const token = adminToken.get()
    if (!token) throw new ApiError('You are not signed in.', { status: 401 })
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers })
  } catch {
    throw new ApiError(
      `Could not reach the rate server at ${API_URL}. Is the backend running?`,
      { status: 0 },
    )
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new ApiError(data.message || response.statusText || 'Request failed', {
      status: response.status,
      errors: data.errors,
    })
  }

  return data
}

export function loginAdmin(username, password) {
  return apiFetch('/api/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

/* `fresh` skips the API's 60-second cache header, for right after a save. */
export const getRates = ({ fresh = false } = {}) =>
  apiFetch('/api/rates', fresh ? { cache: 'no-store' } : {})
export const getRateSchema = () => apiFetch('/api/rates/schema')

export const saveRates = (body) =>
  apiFetch('/api/rates', { method: 'PUT', auth: true, body: JSON.stringify(body) })
