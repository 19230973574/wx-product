---
name: wx-product-frontend
description: >-
  Develops the wx-product WeChat ops admin frontend (React, Vite, Shadcn, dark
  theme). Use when adding pages, auth flows, API integration, or refactoring
  under src/ in the wx-product repository.
---

# wx-product 前端开发

## 技术栈

React 18 · Vite 6 · TypeScript · Tailwind · Shadcn/UI · react-router-dom · axios · zod · react-hook-form

## 分层（必须遵守）

1. **pages**：路由入口，不写 fetch/复杂 state
2. **features/{domain}**：业务域（如 `auth`）含 schemas、services、hooks、components
3. **lib**：api client、auth token、constants、utils
4. **components/ui**：Shadcn 原子组件

## 新增 API 步骤

1. 在 `features/{domain}/types/` 定义请求/响应类型
2. 在 `features/{domain}/services/` 调用 `request<T>()` from `@/lib/api/client`
3. 在 `features/{domain}/hooks/` 封装 loading、toast、导航
4. 组件/页面只调用 hook

## 账号路由

见 `@/lib/constants` 的 `AUTH_ROUTES`。后端代理：`/api` → `localhost:8080`。

## 埋点

`trackEvent()` from `@/lib/analytics/track`，PRD 事件名勿改。

## 参考

- 架构 rule：`.cursor/rules/frontend-architecture.mdc`
- 样式 rule：`.cursor/rules/react-shadcn.mdc`
