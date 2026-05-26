import { Bot, FileText, Shield, Users } from 'lucide-react'

import { APP_TAGLINE, APP_TITLE } from '@/lib/constants'

const HIGHLIGHTS = [
  {
    icon: FileText,
    title: '公众号一站式运营',
    description: '绑定账号、排期发布、数据看板统一入口',
  },
  {
    icon: Bot,
    title: 'AI 智能改写',
    description: '多风格润色，提升内容产出效率',
  },
  {
    icon: Users,
    title: '团队协作',
    description: '角色权限分明，操作全程可追溯',
  },
  {
    icon: Shield,
    title: '企业级安全',
    description: '邮箱验证登录，账号状态可管控',
  },
] as const

export function AuthBillboard() {
  return (
    <aside
      className="relative hidden flex-col justify-between overflow-hidden bg-zinc-950 p-10 text-zinc-50 lg:flex lg:p-14"
      aria-label="产品介绍"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_0%,hsl(263_70%_50%/0.35),transparent_50%),radial-gradient(ellipse_60%_50%_at_80%_100%,hsl(220_70%_40%/0.2),transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-12 bottom-1/4 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl"
        aria-hidden
      />

      <div className="relative z-10">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/30 ring-1 ring-primary/50">
            <span className="text-sm font-bold text-primary-foreground">WX</span>
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight">{APP_TITLE}</p>
            <p className="text-sm text-zinc-400">{APP_TAGLINE}</p>
          </div>
        </div>

        <h2 className="max-w-md text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
          让内容运营
          <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
            {' '}
            更高效、更可信
          </span>
        </h2>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-zinc-400">
          面向运营团队的内部 SaaS 后台，统一管理公众号、文章与 AI 能力。
        </p>
      </div>

      <ul className="relative z-10 mt-12 space-y-5">
        {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
              <Icon className="h-5 w-5 text-violet-400" aria-hidden />
            </div>
            <div>
              <p className="font-medium text-zinc-100">{title}</p>
              <p className="mt-0.5 text-sm text-zinc-500">{description}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="relative z-10 mt-10 text-xs text-zinc-600">
        © {new Date().getFullYear()} {APP_TITLE}
      </p>
    </aside>
  )
}
