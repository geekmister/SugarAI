# AI 控制台技术架构方案

## 1. 概述

目标是构建一个基于 Nuxt 3 的 AI 控制台应用，主要功能为对话、任务执行、模型切换。视觉风格对标 GitHub 仓库式界面，强调简洁卡片、深浅主题、线性边框和代码风格 UI。

应用必须支持：
- 对话控制台
- 任务执行/管理
- 模型配置与会话模型切换
- 深色/浅色主题切换
- 多语言支持

---

## 2. 核心技术栈

- Nuxt 3
- SSR：`ssr: true`
- Tailwind CSS
- NuxtUI
- Pinia
- `@nuxtjs/i18n` / `nuxt-i18n`
- `@nuxtjs/color-mode`
- Nitro API 路由
- TypeScript
- Vite

---

## 3. 目录结构

```text
app.vue
nuxt.config.ts
tailwind.config.ts
tsconfig.json

layouts/
  default.vue
  console.vue

pages/
  index.vue
  chat.vue
  tasks.vue
  models.vue
  settings.vue

components/
  layout/
    AppShell.vue
    SideNav.vue
    TopBar.vue
    MobileNav.vue
    FooterBar.vue
  chat/
    ChatPanel.vue
    ConversationList.vue
    ChatMessage.vue
    MessageInput.vue
    ModelSwitcher.vue
    ChatHeader.vue
  task/
    TaskBoard.vue
    TaskCard.vue
    TaskDetailDrawer.vue
    TaskFilterBar.vue
  model/
    ModelCard.vue
    ModelConfigForm.vue
    ModelSceneSelector.vue
  common/
    InfoCard.vue
    SectionHeader.vue
    IconButton.vue
    Badge.vue
    LanguageSwitcher.vue
    ThemeToggle.vue

stores/
  chat.ts
  task.ts
  model.ts
  ui.ts
  user.ts

composables/
  useChat.ts
  useTask.ts
  useModel.ts
  useI18n.ts
  useTheme.ts

server/api/
  chat.post.ts
  chat.history.get.ts
  tasks.get.ts
  tasks.post.ts
  tasks.put.ts
  models.get.ts
  models.put.ts
  settings.get.ts
  settings.put.ts

locales/
  en.json
  zh.json
  ja.json
  ko.json

assets/
  css/
    tailwind.css
  images/
  icons/
```

---

## 4. 页面与模块说明

### 4.1 `index.vue` - 控制台首页

- 关键指标卡片
- 会话与任务概览
- 模型状态展示
- 最近活动列表

### 4.2 `chat.vue` - 对话页

- 左侧会话列表
- 中央消息流
- 右侧模型切换与参数面板
- 顶部搜索、语言、主题切换

### 4.3 `tasks.vue` - 任务页

- 任务列表/任务看板
- 任务状态过滤
- 任务详情抽屉
- 执行历史与日志

### 4.4 `models.vue` - 模型配置页

- 可用模型列表
- 全局默认模型
- 会话模型覆盖
- 参数模板配置（温度、top_p、max_tokens、上下文长度）

### 4.5 `settings.vue` - 系统设置页

- 语言设置
- 主题设置
- 用户偏好
- API / Key 管理

---

## 5. 视觉风格

### 5.1 样式基调

- GitHub 仓库类视觉风格：简洁、稳重、卡片化、边框线性
- 主色系：中性灰、低饱和蓝、代码风文本
- 视觉表现：左侧导航、顶部工具栏、深浅主题、卡片分层

### 5.2 主题配色

- `dark`：`bg-slate-950`, `border-slate-700`, `text-slate-100`
- `light`：`bg-slate-50`, `border-slate-200`, `text-slate-900`
- 交互强调：`emerald-400`, `blue-500`, `slate-400`

### 5.3 关键界面要素

- `SideNav`：类似 GitHub 侧边栏样式
- `ConversationList`：类似 issue 列表
- `ChatMessage`：气泡 + 代码块风格
- `ModelSwitcher`：下拉式模型选择器
- `TaskCard`：状态标签与操作按钮
- `ThemeToggle` / `LanguageSwitcher`：全局可见

---

## 6. 多语言与主题方案

### 6.1 多语言

使用 `@nuxtjs/i18n`:
- 支持：`zh`, `en`, `ja`, `ko`
- 默认语言：`zh`
- URL 策略：`prefix_except_default`
- 文案：所有按钮、提示、状态、任务、模型名称均本地化

### 6.2 主题

使用 `@nuxtjs/color-mode`:
- 自动识别系统主题
- 用户手动切换 `dark/light`
- 保存到 `localStorage`
- Tailwind 定义主题变量

---

## 7. 状态管理

### `stores/chat.ts`

- conversations
- currentConversationId
- messages
- sendMessage()
- switchConversation()

### `stores/task.ts`

- tasks
- selectedTaskId
- taskLogs
- createTask()
- updateTaskStatus()

### `stores/model.ts`

- models
- defaultModelId
- conversationModelMap
- currentModelId
- updateModel()

### `stores/ui.ts`

- isDark
- locale
- sidebarCollapsed
- notification

### `stores/user.ts`

- profile
- preferences
- apiKey

---

## 8. API 设计

### 8.1 对话 API

- `POST /api/chat`
  - body: `{ conversationId, message, modelId, params }`
- `GET /api/chat/history`
  - query: `conversationId`

### 8.2 任务 API

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `GET /api/tasks/:id/logs`

### 8.3 模型 API

- `GET /api/models`
- `PUT /api/models/:id`
- `GET /api/models/default`

### 8.4 设置 API

- `GET /api/settings`
- `PUT /api/settings`

---

## 9. 关键组件

### 9.1 AppShell

- 左侧 `SideNav`
- 顶部 `TopBar`
- 主内容区
- 底部 `ThemeToggle` / `LanguageSwitcher`

### 9.2 ChatPanel

- 对话消息流
- 发送输入区
- `ModelSwitcher`
- 快捷指令区域

### 9.3 TaskBoard

- 任务卡片
- 状态过滤
- 任务详情侧边栏

### 9.4 ModelSwitcher

- 当前模型显示
- 会话级切换
- 参数概览

---

## 10. 开发与部署建议

### 开发阶段

1. 搭建 Nuxt 3 + Tailwind + Pinia + i18n + color-mode
2. 实现基础布局：`AppShell`, `SideNav`, `TopBar`
3. 完成关键页面：`chat.vue`, `tasks.vue`, `models.vue`
4. 补充 API 与状态管理
5. 视觉打磨：深/浅色、卡片、交互动画

### 部署推荐

- Vercel / Netlify / Cloudflare Pages（支持 SSR）
- 自托管：Docker + Nitro
- CI/CD：GitHub Actions

---

## 11. 参考对标网站与开源资源

- 对标视觉：`https://github.com/lobehub/lobehub`
- 开源技术：
  - `https://github.com/nuxt/nuxt`
  - `https://github.com/tailwindlabs/tailwindcss`
  - `https://github.com/vuejs/pinia`
  - `https://github.com/nuxt-community/i18n-module`
  - `https://github.com/nuxt/framework`

---

## 12. 结语

本方案聚焦于 AI 控制台核心业务，保持视觉对标 GitHub 仓库风格，不引入无关官网或营销页面内容。