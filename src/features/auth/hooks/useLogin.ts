import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { authService } from '@/features/auth/services/auth.service'
import type { LoginFormValues } from '@/features/auth/schemas/auth.schemas'
import { getErrorMessage } from '@/lib/api/errors'
import { setAuthToken } from '@/lib/auth/token'
import { AUTH_ROUTES } from '@/lib/constants'
import { trackEvent } from '@/lib/analytics/track'

export function useLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const [loading, setLoading] = useState(false)

  const login = async (values: LoginFormValues) => {
    trackEvent('user_login_attempt', { email: values.email })
    setLoading(true)
    try {
      const result = await authService.login({
        email: values.email,
        password: values.password,
        rememberMe: values.rememberMe,
      })
      setAuthToken(result.token, values.rememberMe)
      trackEvent('user_login_success', { email: values.email })
      toast.success('登录成功')
      const from =
        (location.state as { from?: { pathname: string } } | null)?.from
          ?.pathname ?? AUTH_ROUTES.home
      navigate(from, { replace: true })
    } catch (error) {
      trackEvent('user_login_failed', { email: values.email })
      toast.error(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return { login, loading }
}
