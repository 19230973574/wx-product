# wx-product

以言为金，以信为契 — 公众号运营管理系统（前端）

## 技术栈

- React 18 + TypeScript + Vite
- Shadcn/UI + Tailwind CSS（暗色主题）
- React Router · Axios · Zod · React Hook Form

## 快速开始

```bash
npm install
npm run dev
```

访问 http://localhost:5173

## 环境变量

复制 `.env.example` 为 `.env`：

```
VITE_API_BASE_URL=/api
```

开发时 Vite 将 `/api` 代理到 `http://localhost:8080`。

## 账号功能页面

| 路径 | 说明 |
|------|------|
| `/login` | 登录 |
| `/register` | 注册 |
| `/forgot-password` | 忘记密码 |
| `/reset-password?email=&token=` | 重置密码 |
| `/activate?email=&code=` | 邮箱激活 |
| `/` | 工作台（需登录） |

## 目录结构

```
src/
  app/           # 根组件与 Providers
  pages/         # 路由页面
  features/      # 业务域（auth 等）
  components/    # UI 与布局
  lib/           # API、鉴权、工具
  routes/        # 路由与守卫
```

## 脚本

- `npm run dev` — 开发服务器
- `npm run build` — 生产构建
- `npm run lint` — ESLint
