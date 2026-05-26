import { useSearchParams } from 'react-router-dom'

import { AuthLayout } from '@/components/common/AuthLayout'
import { ActivatePanel } from '@/features/auth/components/ActivatePanel'

export function ActivatePage() {
  const [searchParams] = useSearchParams()
  const email = searchParams.get('email') ?? ''
  const code = searchParams.get('code') ?? ''

  return (
    <AuthLayout title="激活账号" description="正在验证您的邮箱">
      <ActivatePanel email={email} code={code} />
    </AuthLayout>
  )
}
