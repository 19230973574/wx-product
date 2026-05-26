import { useSearchParams } from 'react-router-dom'

import { AuthLayout } from '@/components/common/AuthLayout'
import { ResetPasswordForm } from '@/features/auth/components/ResetPasswordForm'

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const email = searchParams.get('email') ?? ''
  const token = searchParams.get('token') ?? ''

  return (
    <AuthLayout title="重置密码" description="请设置您的新密码">
      <ResetPasswordForm email={email} token={token} />
    </AuthLayout>
  )
}
