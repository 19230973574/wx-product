import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { hasAuthToken } from '@/lib/auth/token'
import { AUTH_ROUTES } from '@/lib/constants'

interface GuardProps {
  children: ReactNode
}

/** 需登录才能访问 */
export function AuthGuard({ children }: GuardProps) {
  const location = useLocation()

  if (!hasAuthToken()) {
    return <Navigate to={AUTH_ROUTES.login} state={{ from: location }} replace />
  }

  return children
}

/** 已登录用户访问登录/注册页时重定向首页 */
export function GuestGuard({ children }: GuardProps) {
  if (hasAuthToken()) {
    return <Navigate to={AUTH_ROUTES.home} replace />
  }

  return children
}
