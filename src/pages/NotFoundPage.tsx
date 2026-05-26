import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { AUTH_ROUTES } from '@/lib/constants'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-6xl font-bold text-muted-foreground">404</h1>
      <p className="text-muted-foreground">页面不存在</p>
      <Button asChild>
        <Link to={AUTH_ROUTES.home}>返回首页</Link>
      </Button>
    </div>
  )
}
