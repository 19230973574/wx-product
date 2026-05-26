import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'

import { FormField } from '@/components/common/FormField'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from '@/features/auth/schemas/auth.schemas'
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword'
import { AUTH_ROUTES } from '@/lib/constants'

export function ForgotPasswordForm() {
  const { sendResetEmail, loading, submitted, successMessage } = useForgotPassword()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  if (submitted) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-sm text-muted-foreground">{successMessage}</p>
        <Button asChild variant="outline" className="w-full">
          <Link to={AUTH_ROUTES.login}>返回登录</Link>
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(sendResetEmail)} className="space-y-4" noValidate>
      <FormField label="邮箱" htmlFor="email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          placeholder="your@email.com"
          autoComplete="email"
          {...register('email')}
        />
      </FormField>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? '发送中…' : '发送重置邮件'}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        <Link to={AUTH_ROUTES.login} className="text-primary hover:underline">
          返回登录
        </Link>
      </p>
    </form>
  )
}
