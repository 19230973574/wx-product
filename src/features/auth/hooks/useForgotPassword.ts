import { useState } from 'react'

import { authService } from '@/features/auth/services/auth.service'
import type { ForgotPasswordFormValues } from '@/features/auth/schemas/auth.schemas'
import { getErrorMessage } from '@/lib/api/errors'
import { trackEvent } from '@/lib/analytics/track'
import { toast } from 'sonner'

const SUCCESS_MESSAGE =
  '如果该邮箱已注册，我们将发送重置密码的链接'

export function useForgotPassword() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const sendResetEmail = async (values: ForgotPasswordFormValues) => {
    trackEvent('user_reset_password_request', { email: values.email })
    setLoading(true)
    try {
      await authService.forgotPassword({ email: values.email })
      setSubmitted(true)
      toast.success(SUCCESS_MESSAGE)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return { sendResetEmail, loading, submitted, successMessage: SUCCESS_MESSAGE }
}
