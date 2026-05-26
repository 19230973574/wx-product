import { AuthLayout } from '@/components/common/AuthLayout'
import { RegisterForm } from '@/features/auth/components/RegisterForm'

export function RegisterPage() {
  return (
    <AuthLayout title="注册账号" description="新成员自助注册">
      <RegisterForm />
    </AuthLayout>
  )
}
