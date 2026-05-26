import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { authService } from '@/features/auth/services/auth.service'
import type { ResetPasswordFormValues } from '@/features/auth/schemas/auth.schemas'
import { getErrorMessage } from '@/lib/api/errors'
import { AUTH_ROUTES } from '@/lib/constants'
import { trackEvent } from '@/lib/analytics/track'

export function useResetPassword(email: string, token: string) {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const resetPassword = async (values: ResetPasswordFormValues) => {
    setLoading(true)
    try {
      await authService.resetPassword({
        email,
        token,
        password: values.password,
      })
      trackEvent('user_reset_password_success', { email })
      toast.success('密码重置成功，请重新登录')
      navigate(AUTH_ROUTES.login, { replace: true })
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return { resetPassword, loading, isValidParams: Boolean(email && token) }
}
