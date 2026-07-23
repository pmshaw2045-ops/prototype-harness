# DESIGN.md 模板

> Google Labs DESIGN.md 规范格式。YAML front matter 为机器可读的设计 token，Markdown body 为人可读的设计理念。
> Phase 3 产出此文件。实际生成时参考 `references/design-md-guide.md`。
>
> **💡 使用自有设计规范**（三选一）：
>
> **方式一（推荐）**：直接修改下方 YAML 中的颜色/字体/间距/阴影/圆角值。然后删除 `_source: "placeholder"` 这行。
>
> **方式二**：如果你有 CSS 变量、Tailwind config、或只是口头描述（"主色蓝的，字体苹方"），直接贴到下方 `_raw_input` 字段里。Agent 会自动转成 YAML token。
>
> **方式三**：什么都不改。Agent 会基于你的需求自动生成设计规范。
>
> 无论哪种方式，Phase 3 检测到模板被修改后，都会跳过风格选择直接使用你的规范。未覆盖的 token 由 Agent 自动补充。

```yaml
---
_source: "placeholder"  # ← 使用自有规范时删除此行。Agent 据此判断：有=默认模板(自主生成), 无=用户已修改(优先采用)
_raw_input: ""  # ← 贴你的 CSS 变量/Tailwind config/口头描述。贴了内容就删 _source，Agent 自动转 YAML
colors:
  primary: "#1a3a52"
  primary-light: "#2d5a7b"
  primary-dark: "#0f2233"
  secondary: "#e8f0f8"
  accent: "#3b82f6"
  accent-hover: "#2563eb"
  success: "#10b981"
  warning: "#f59e0b"
  error: "#ef4444"
  background: "#ffffff"
  surface: "#f8fafc"
  surface-raised: "#ffffff"
  text-primary: "#0f172a"
  text-secondary: "#475569"
  text-tertiary: "#94a3b8"
  border: "#e2e8f0"
  border-focus: "#3b82f6"

typography:
  font-family-base: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
  font-family-mono: "'JetBrains Mono', 'Fira Code', monospace"
  font-size-xs: 12px
  font-size-sm: 13px
  font-size-base: 14px
  font-size-lg: 16px
  font-size-xl: 20px
  font-size-2xl: 24px
  font-size-3xl: 32px
  font-weight-normal: 400
  font-weight-medium: 500
  font-weight-semibold: 600
  font-weight-bold: 700
  line-height-tight: 1.25
  line-height-normal: 1.5
  line-height-relaxed: 1.75

spacing:
  # 4px 基准模块化体系
  scale-unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  # 使用规则（Agent 在生成时必须遵守）：
  # - 同层级元素间距 = sm/md；跨层级间距 = lg/xl
  # - 卡片内 padding = md (16px)；卡片间 gap = lg (24px)
  # - 表格单元格 padding = sm (8px)；页面四周 padding = lg (24px)
  # - 按钮内部 padding-x = md, padding-y = sm
  page-padding-x: 24px
  page-padding-y: 16px
  card-padding: 16px
  section-gap: 24px
  table-cell-padding: 8px 12px
  button-padding: 8px 16px
  form-item-gap: 16px

shadows:
  none: "none"
  sm: "0 1px 2px rgba(0,0,0,0.05)"
  md: "0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -2px rgba(0,0,0,0.05)"
  lg: "0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.04)"
  xl: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.04)"

radius:
  none: 0px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px

# 动效微交互（消除 AI slop 感的最低配置）
# Agent 在生成按钮/卡片/弹窗/导航时必须套用
motion:
  interactive: "cubic-bezier(0.4, 0, 0.2, 1) 150ms"  # hover/press/focus 过渡
  appear: "cubic-bezier(0, 0, 0.2, 1) 200ms"         # modal/sheet/dropdown 出现
  usage: |
    所有交互元素统一使用 var(--motion-interactive)，弹窗/抽屉使用 var(--motion-appear)。
    禁止使用 linear 或无过渡的瞬间跳变。
---

## Overview

<一句话描述这个设计系统的核心设计哲学>

## Colors

### 色彩系统设计理念

<为什么选这个主色？它传达什么感觉？>

### 使用规则

- **Primary**：用于主操作按钮、导航选中态、品牌标识区域
- **Accent**：用于次要操作、链接、高亮信息
- **Semantic colors**（success/warning/error）：用于状态标签、通知、表单校验
- **Surface层级**：background（页面底）→ surface（卡片/面板）→ surface-raised（弹窗/抽屉）

### Do's and Don'ts

- ✅ 用 primary 作为页面中最突出的操作色
- ✅ 用 border 作为默认分隔线，border-focus 仅用于输入框聚焦态
- ❌ 不要在非品牌区域滥用 primary 色
- ❌ 不要混用不同层级的 surface 色作为同一组件的背景

## Typography

### 字体系统设计理念

<为什么选这个字体？中西文混排效果如何？>

### 字号层级

| 层级 | Token | 用途 |
|---|---|---|
| H1 | 3xl | 页面标题 |
| H2 | 2xl | 区块标题 |
| H3 | xl | 子区块标题 |
| Body | base | 正文、表格内容、表单标签 |
| Caption | sm | 辅助说明、时间戳、次要信息 |
| Fine Print | xs | 脚注、法律文本 |

### Do's and Don'ts

- ✅ 每个页面最多使用 3 个字号层级
- ✅ 中西文混排时确保 baseline 对齐
- ❌ 不要用粗体替代字号层级区分
- ❌ 不要同时使用超过 2 种字重

## Layout

### 布局原则

<描述布局的核心规则：网格系统、响应式断点、内容区最大宽度等>

### 页面模板

- **列表+详情**：左栏 320px 固定 + 右栏自适应
- **全宽表格**：内容区 100%，表格列自适应
- **卡片网格**：min 280px，auto-fill 排列

## Elevation & Depth

<描述阴影的层级语义——什么时候用 sm/md/lg/xl？>

## Components

<逐组件描述设计规则。至少覆盖：>

### Button
- 三种变体：primary / secondary / ghost
- 三种尺寸：sm / md / lg
- 四种状态：default / hover / active / disabled
- 加载态：spinner + 禁用

### Input
- 标签位置：顶置（默认）/ 左侧（空间充裕时）
- 状态：default / focus / error / disabled
- 错误信息：红色文字 + 红色边框

### Table
- 表头固定
- 行悬停高亮
- 斑马纹（可选，数据密集时开启）

### Navigation
- 侧边栏模式：宽度、折叠行为
- 顶部导航模式：高度、下拉菜单

### Card
- 内边距标准
- 标题区 + 内容区 + 操作区

<其他组件按需添加>

## Status & Badging

<B 端是状态驱动的。定义业务状态到视觉的映射：>

| 状态类型 | 示例 | 颜色映射 | Badge 样式 |
|----------|------|---------|-----------|
| 进行中/活跃 | 审批中、处理中 | `info` / `primary-light` | 实心圆点 + 文字 |
| 成功/已完成 | 已通过、已上架 | `success` | 绿色背景 + 白色文字 |
| 警告/待处理 | 即将过期、库存不足 | `warning` | 黄色背景 + 深色文字 |
| 错误/已拒绝 | 已驳回、已下架 | `error` | 红色背景 + 白色文字 |
| 中性/草稿 | 草稿、待提交 | `text-tertiary` | 灰色背景 |

## Data Visualization

<B 端 Dashboard/看板的数据可视化 token：>

- **图表色板**：至少 6 色，色相均匀分布，色盲友好
- **KPI 卡片**：大数字（2xl）+ 趋势箭头（▲▼）+ 对比文字（较昨日 +12%）
- **进度/占比**：环形图 + 百分比文字居中
- **阈值色**：正常（success）/ 预警（warning）/ 超标（error）

## Feedback Patterns

<B 端高频反馈组件的定位与样式：>

| 组件 | 位置 | 持续时间 | 交互 |
|------|------|---------|------|
| Toast 通知 | 右上角固定 | 3s 自动消失 | 可手动关闭 |
| Loading 骨架 | 内容区原位 | 数据加载期间 | 自动替换为真实内容 |
| 空状态 | 内容区居中 | 持久 | 含插画 + 引导文案 + 操作按钮 |
| 错误状态 | 内容区居中 | 持久 | 含错误描述 + 重试按钮 |
| 确认弹窗 | 页面中心遮罩 | 用户操作后关闭 | 含取消 + 确认按钮 |

## Responsive

<响应式策略：断点、侧边栏折叠、表格横向滚动>

## Accessibility

- 色对比度：所有文本-背景组合 ≥ WCAG AA（4.5:1）
- 焦点指示器：所有可交互元素有可见的 focus ring
- 键盘导航：Tab 键顺序合理
