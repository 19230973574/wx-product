import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'

import { FormField } from '@/components/common/FormField'
import { PasswordInput } from '@/components/common/PasswordInput'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  registerSchema,
  type RegisterFormValues,
} from '@/features/auth/schemas/auth.schemas'
import { useRegister } from '@/features/auth/hooks/useRegister'
import { AUTH_ROUTES } from '@/lib/constants'

export function RegisterForm() {
  const { register: submitRegister, loading, emailSent, sentEmail, goToLogin } =
    useRegister()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      inviteCode: '',
    },
  })

  if (emailSent) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-sm text-muted-foreground">
          验证邮件已发送至{' '}
          <span className="font-medium text-foreground">{sentEmail}</span>
          ，请查收并点击链接激活账号。
        </p>
        <Button type="button" variant="outline" className="w-full" onClick={goToLogin}>
          返回登录
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(submitRegister)} className="space-y-4" noValidate>
      <p className="rounded-md bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
        我们将发送验证邮件到您的邮箱，请点击链接激活账号
      </p>

      <FormField label="邮箱" htmlFor="email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          placeholder="your@email.com"
          autoComplete="email"
          {...register('email')}
        />
      </FormField>

      <FormField label="密码" htmlFor="password" error={errors.password?.message}>
        <PasswordInput
          id="password"
          placeholder="至少 8 位，含字母和数字"
          autoComplete="new-password"
          {...register('password')}
        />
      </FormField>

      <FormField
        label="确认密码"
        htmlFor="confirmPassword"
        error={errors.confirmPassword?.message}
      >
        <PasswordInput
          id="confirmPassword"
          placeholder="再次输入密码"
          autoComplete="new-password"
          {...register('confirmPassword')}
        />
      </FormField>

      <FormField
        label="邀请码（可选）"
        htmlFor="inviteCode"
        error={errors.inviteCode?.message}
      >
        <Input
          id="inviteCode"
          placeholder="如有团队邀请码请填写"
          {...register('inviteCode')}
        />
      </FormField>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? '提交中…' : '注册'}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        已有账号？{' '}
        <Link to={AUTH_ROUTES.login} className="text-primary hover:underline">
          去登录
        </Link>
      </p>
    </form>
  )
}
