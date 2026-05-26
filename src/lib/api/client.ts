import axios from 'axios'

import { AUTH_ROUTES } from '@/lib/constants'
import { clearAuthToken, getAuthToken } from '@/lib/auth/token'
import type { ApiResponse } from '@/types/api'

import { ApiError } from './errors'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api'

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => {
    const payload = response.data as ApiResponse
    if (payload && typeof payload.code === 'number' && payload.code !== 0) {
      throw new ApiError(payload.message || '请求失败', payload.code, response.status)
    }
    return response
  },
  (error) => {
    const status = error.response?.status
    if (status === 401) {
      clearAuthToken()
      const path = window.location.pathname
      if (!path.startsWith('/login') && !path.startsWith('/register')) {
        window.location.href = AUTH_ROUTES.login
      }
    }
    return Promise.reject(error)
  },
)

export async function request<T>(
  config: Parameters<typeof apiClient.request>[0],
): Promise<T> {
  const response = await apiClient.request<ApiResponse<T>>(config)
  return response.data.data
}
