import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { authService } from '@/features/auth/services/auth.service'
import { getErrorMessage } from '@/lib/api/errors'
import { AUTH_ROUTES } from '@/lib/constants'
import { trackEvent } from '@/lib/analytics/track'

type ActivateStatus = 'idle' | 'loading' | 'success' | 'error' | 'expired'

export function useActivate(email: string, code: string) {
  const navigate = useNavigate()
  const [status, setStatus] = useState<ActivateStatus>('idle')
  const [resending, setResending] = useState(false)

  const activate = useCallback(async () => {
    if (!email || !code) {
      setStatus('error')
      return
    }
    setStatus('loading')
    try {
      await authService.activate({ email, code })
      trackEvent('user_activate_success', { email })
      setStatus('success')
      toast.success('激活成功，请登录')
      setTimeout(() => navigate(AUTH_ROUTES.login, { replace: true }), 1500)
    } catch (error) {
      const message = getErrorMessage(error)
      if (message.includes('过期') || message.includes('失效')) {
        setStatus('expired')
      } else {
        setStatus('error')
      }
      toast.error(message)
    }
  }, [email, code, navigate])

  useEffect(() => {
    if (email && code) {
      void activate()
    }
  }, [email, code, activate])

  const resendActivation = async () => {
    if (!email) return
    setResending(true)
    try {
      await authService.resendActivation({ email })
      trackEvent('user_activate_email_sent', { email })
      toast.success('验证邮件已重新发送')
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setResending(false)
    }
  }

  return { status, resending, resendActivation, isValidParams: Boolean(email && code) }
}
