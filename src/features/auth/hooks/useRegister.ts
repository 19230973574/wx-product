import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { authService } from '@/features/auth/services/auth.service'
import type { RegisterFormValues } from '@/features/auth/schemas/auth.schemas'
import { getErrorMessage } from '@/lib/api/errors'
import { AUTH_ROUTES } from '@/lib/constants'
import { trackEvent } from '@/lib/analytics/track'

export function useRegister() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [sentEmail, setSentEmail] = useState('')

  const register = async (values: RegisterFormValues) => {
    trackEvent('user_register_attempt', { email: values.email })
    setLoading(true)
    try {
      const result = await authService.register({
        email: values.email,
        password: values.password,
        inviteCode: values.inviteCode || undefined,
      })
      trackEvent('user_register_success', { email: values.email })
      trackEvent('user_activate_email_sent', { email: values.email })
      setSentEmail(result.email)
      setEmailSent(true)
      if (result.resent) {
        toast.success('该邮箱已注册但未激活，我们重新发送了验证邮件')
      } else {
        toast.success('验证邮件已发送至您的邮箱，请查收并激活')
      }
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  const goToLogin = () => navigate(AUTH_ROUTES.login)

  return { register, loading, emailSent, sentEmail, goToLogin }
}
