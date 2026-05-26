import type { AxiosError } from 'axios'

import type { ApiResponse } from '@/types/api'

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly code: number,
    public readonly status?: number,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const ERROR_MESSAGES: Record<number, string> = {
  400: '请求参数有误',
  401: '登录已过期，请重新登录',
  403: '没有访问权限',
  404: '请求的资源不存在',
  409: '资源冲突',
  423: '账号已被锁定',
  429: '请求过于频繁，请稍后再试',
  503: '邮件服务暂不可用，请稍后重试或联系管理员',
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message
  }

  if (isAxiosError(error)) {
    const data = error.response?.data as ApiResponse | undefined
    if (data?.message) {
      return data.message
    }
    const status = error.response?.status
    if (status && ERROR_MESSAGES[status]) {
      return ERROR_MESSAGES[status]
    }
    if (error.message === 'Network Error') {
      return '网络连接失败，请检查网络后重试'
    }
  }

  if (error instanceof Error) {
    return error.message
  }

  return '操作失败，请稍后重试'
}

export function parseApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error
  }

  if (isAxiosError(error)) {
    const data = error.response?.data as ApiResponse | undefined
    const status = error.response?.status
    const code = data?.code ?? status ?? 500
    const message =
      data?.message ?? (status ? ERROR_MESSAGES[status] : undefined) ?? '请求失败'
    return new ApiError(message, code, status)
  }

  return new ApiError(getErrorMessage(error), 500)
}

function isAxiosError(error: unknown): error is AxiosError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'isAxiosError' in error &&
    (error as AxiosError).isAxiosError === true
  )
}
