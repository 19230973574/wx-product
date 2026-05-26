import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'

import { FormField } from '@/components/common/FormField'
import { PasswordInput } from '@/components/common/PasswordInput'
import { Button } from '@/components/ui/button'
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '@/features/auth/schemas/auth.schemas'
import { useResetPassword } from '@/features/auth/hooks/useResetPassword'
import { AUTH_ROUTES } from '@/lib/constants'

interface ResetPasswordFormProps {
  email: string
  token: string
}

export function ResetPasswordForm({ email, token }: ResetPasswordFormProps) {
  const { resetPassword, loading, isValidParams } = useResetPassword(email, token)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  if (!isValidParams) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-sm text-destructive">
          该链接已失效，请重新申请重置密码
        </p>
        <Button asChild variant="outline" className="w-full">
          <Link to={AUTH_ROUTES.forgotPassword}>重新申请</Link>
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(resetPassword)} className="space-y-4" noValidate>
      <FormField label="新密码" htmlFor="password" error={errors.password?.message}>
        <PasswordInput
          id="password"
          placeholder="至少 8 位，含字母和数字"
          autoComplete="new-password"
          {...register('password')}
        />
      </FormField>

      <FormField
        label="确认新密码"
        htmlFor="confirmPassword"
        error={errors.confirmPassword?.message}
      >
        <PasswordInput
          id="confirmPassword"
          placeholder="再次输入新密码"
          autoComplete="new-password"
          {...register('confirmPassword')}
        />
      </FormField>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? '提交中…' : '重置密码'}
      </Button>
    </form>
  )
}
