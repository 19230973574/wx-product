import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useActivate } from '@/features/auth/hooks/useActivate'
import { AUTH_ROUTES } from '@/lib/constants'

interface ActivatePanelProps {
  email: string
  code: string
}

export function ActivatePanel({ email, code }: ActivatePanelProps) {
  const { status, resending, resendActivation, isValidParams } = useActivate(
    email,
    code,
  )

  if (!isValidParams) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-sm text-destructive">激活链接无效，请检查邮件中的链接</p>
        <Button asChild variant="outline" className="w-full">
          <Link to={AUTH_ROUTES.register}>重新注册</Link>
        </Button>
      </div>
    )
  }

  if (status === 'loading' || status === 'idle') {
    return (
      <div className="flex flex-col items-center gap-3 py-6">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">正在激活账号…</p>
      </div>
    )
  }

  if (status === 'success') {
    return (
      <div className="space-y-4 text-center">
        <p className="text-sm text-green-400">激活成功，即将跳转到登录页…</p>
      </div>
    )
  }

  if (status === 'expired') {
    return (
      <div className="space-y-4 text-center">
        <p className="text-sm text-muted-foreground">
          链接已过期，请重新注册或点击重新发送激活邮件
        </p>
        <Button
          className="w-full"
          disabled={resending}
          onClick={() => void resendActivation()}
        >
          {resending ? '发送中…' : '重新发送激活邮件'}
        </Button>
        <Button asChild variant="outline" className="w-full">
          <Link to={AUTH_ROUTES.register}>重新注册</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4 text-center">
      <p className="text-sm text-destructive">激活失败，请稍后重试</p>
      <Button
        className="w-full"
        disabled={resending}
        onClick={() => void resendActivation()}
      >
        {resending ? '发送中…' : '重新发送激活邮件'}
      </Button>
      <Button asChild variant="outline" className="w-full">
        <Link to={AUTH_ROUTES.login}>返回登录</Link>
      </Button>
    </div>
  )
}
