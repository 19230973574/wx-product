import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { AppShell } from '@/components/layout/AppShell'
import { APP_TAGLINE } from '@/lib/constants'

export function HomePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">工作台</h2>
          <p className="mt-1 text-muted-foreground">{APP_TAGLINE}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">公众号管理</CardTitle>
              <CardDescription>绑定与管理运营公众号</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">功能开发中…</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">文章管理</CardTitle>
              <CardDescription>草稿、发布与素材库</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">功能开发中…</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">AI 改写</CardTitle>
              <CardDescription>智能润色与风格转换</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">功能开发中…</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
