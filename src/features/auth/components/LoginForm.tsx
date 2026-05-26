import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'

import { FormField } from '@/components/common/FormField'
import { PasswordInput } from '@/components/common/PasswordInput'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  loginSchema,
  type LoginFormValues,
} from '@/features/auth/schemas/auth.schemas'
import { useLogin } from '@/features/auth/hooks/useLogin'
import { AUTH_ROUTES } from '@/lib/constants'

export function LoginForm() {
  const { login, loading } = useLogin()
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  })

  const rememberMe = watch('rememberMe')

  return (
    <form onSubmit={handleSubmit(login)} className="space-y-4" noValidate>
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
          placeholder="请输入密码"
          autoComplete="current-password"
          {...register('password')}
        />
      </FormField>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Checkbox
            id="rememberMe"
            checked={rememberMe}
            onCheckedChange={(checked) =>
              setValue('rememberMe', checked === true)
            }
          />
          <Label htmlFor="rememberMe" className="cursor-pointer font-normal">
            记住我
          </Label>
        </div>
        <Link
          to={AUTH_ROUTES.forgotPassword}
          className="text-sm text-primary hover:underline"
        >
          忘记密码？
        </Link>
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? '登录中…' : '登录'}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        还没有账号？{' '}
        <Link to={AUTH_ROUTES.register} className="text-primary hover:underline">
          立即注册
        </Link>
      </p>
    </form>
  )
}
