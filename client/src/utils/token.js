import { jwtDecode } from 'jwt-decode'

export function decodeToken(token) {
  if (!token) return null
  try {
    return jwtDecode(token)
  } catch (_) {
    return null
  }
}

export function isTokenExpired(token) {
  const payload = decodeToken(token)
  if (!payload || !payload.exp) return true
  const nowSeconds = Math.floor(Date.now() / 1000)
  return payload.exp <= nowSeconds
} 