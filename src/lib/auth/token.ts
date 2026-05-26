import { REMEMBER_KEY, TOKEN_KEY } from '@/lib/constants'

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setAuthToken(token: string, remember: boolean): void {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(REMEMBER_KEY, remember ? '1' : '0')
}

export function isRememberMe(): boolean {
  return localStorage.getItem(REMEMBER_KEY) === '1'
}

export function clearAuthToken(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REMEMBER_KEY)
}

export function hasAuthToken(): boolean {
  return Boolean(getAuthToken())
}
