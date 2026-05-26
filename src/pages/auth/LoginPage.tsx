import { AuthLayout } from '@/components/common/AuthLayout'
import { LoginForm } from '@/features/auth/components/LoginForm'

export function LoginPage() {
  return (
    <AuthLayout title="登录" description="使用公司邮箱登录系统">
      <LoginForm />
    </AuthLayout>
  )
}
