import type { ReactNode } from 'react'

import { AuthBillboard } from '@/components/common/AuthBillboard'
import { APP_TAGLINE, APP_TITLE } from '@/lib/constants'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

interface AuthLayoutProps {
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
}

/** SaaS 认证页：左侧广告牌 + 右侧表单 */
export function AuthLayout({
  title,
  description,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthBillboard />

      <div className="relative flex flex-col justify-center bg-background px-6 py-10 sm:px-10 lg:px-16 xl:px-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background lg:hidden"
          aria-hidden
        />

        <div className="relative z-10 mx-auto w-full max-w-md">
          {/* 移动端：左侧广告牌隐藏时展示品牌 */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 ring-1 ring-primary/40">
              <span className="text-sm font-bold text-primary">WX</span>
            </div>
            <div>
              <p className="font-semibold leading-tight">{APP_TITLE}</p>
              <p className="text-xs text-muted-foreground">{APP_TAGLINE}</p>
            </div>
          </div>

          <Card className="border-border/60 shadow-none lg:border-0 lg:bg-transparent lg:shadow-none">
            <CardHeader className="px-0 pb-4 lg:px-0">
              <CardTitle className="text-2xl">{title}</CardTitle>
              {description ? (
                <CardDescription className="text-base">{description}</CardDescription>
              ) : null}
            </CardHeader>
            <CardContent className="px-0 lg:px-0">{children}</CardContent>
          </Card>

          {footer ? (
            <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
