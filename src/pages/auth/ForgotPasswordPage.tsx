import { AuthLayout } from '@/components/common/AuthLayout'
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm'

export function ForgotPasswordPage() {
  return (
    <AuthLayout title="忘记密码" description="我们将向您的邮箱发送重置链接">
      <ForgotPasswordForm />
    </AuthLayout>
  )
}
