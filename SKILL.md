---
name: prototype-harness
description: |
  B端产品原型生成 Skill。把截图/PRD/需求描述转化为高质量、可交付的产品原型（HTML 或 React 工程）。
  核心机制：分阶段编排 + 硬停检查点 → 逐层锁定设计自由度 → 根除 AI Slop。
  触发场景：原型生成、Demo、Mockup、UI改版、B端产品设计、面试作品集、PRD转原型。
  不支持：后台管理系统表单生成、通用 Web App、游戏界面。
  Agent-agnostic：支持 Claude Code / Codex / Cursor / Hermes / Gemini CLI 等。
  完全自给自足——不依赖任何外部 Skill 安装。纯文本模型可用，无需多模态。
version: 2.5.0
---

# Prototype Harness

> 在你的 Agent 里描述你的产品需求，拿回一份能交付的高质量 B 端原型。
>
> 不是「AI 做的还行」那种水平——是每个设计决策都有理由、每个 token 都可追溯。
> v2.5.0：品质自动审计 + 可复用组件库 + 标准化数据层 + 工程交接规格 + 设计资产全面扩充（16 风格 / 40 交互 / 67 图标）。

---

## 环境要求

**本 Skill 对纯文本模型完全可用。** 所有视觉分析已替换为浏览器编程化提取 + CSS token 合规审计，比"看图猜色"更精确。

| Phase | 推荐能力 | 纯文本模型方案 |
|-------|----------|---------------|
| Phase 1 存量 | 浏览器工具（browser_console） | `getComputedStyle()` 编程提取 CSS token |
| Phase 4 验证 | 浏览器工具 | CSS token 合规审计脚本 |
| Phase 6 终审 | 浏览器工具 | 自动化 CSS 审计 + ARIA 扫描 |

**纯文本模型完全可用的原因**：我们不"看"截图——我们在浏览器中打开 HTML，用 JS 提取计算后样式。hex 色值、px 间距、字重数值全部精确到原始值。多模态模型的作用降级为"锦上添花"（如纯截图无 HTML 时的 fallback）。

---

## 边界（先判断要不要进这个 Skill）

进本 Skill 之前，先确认三件事：

- 用户要的是 **B 端产品原型**（后台系统 / SaaS 工具 / 数据看板 / 配置平台 / 工作台），不是营销落地页、不是游戏界面、不是纯表单 CRUD。
- 用户给了 **输入素材**（页面截图 / HTML 另存为 / PRD / 需求描述 / 竞品参考），至少有一种。只有一句话"帮我做个好看的系统"且无任何上下文 → 先反问要点素材或方向。
- 产出物是 **可交互的原型文件**（单 HTML 或 React 工程），不是设计稿图片、不是 PPT。

---

## 设计资产（Agent 自带，无需外部安装）

本 Skill 完全自给自足。以下资产随 Skill 一起分发：

| 资产 | 内容 | 使用阶段 |
|------|------|----------|
| `references/style-gallery.html` | 16 种 B 端风格（含 Chinese Enterprise 政务风 + Financial Dashboard + Notion Hybrid）+ Surface 对照表 + 暗色预览 | Phase 3 / Checkpoint 1 |
| `references/layout-gallery.html` | 7 种布局方向 + 场景对照表 | Phase 3 / Checkpoint 1 |
| `references/kitchen-sink.html` | 风格/布局/场景全量组合预览（GitHub hero 展示页） | Phase 0 / 对外展示 |
| `references/interaction-patterns.html` | 40 类交互组件（v2.5：+内联编辑/日期选择/右键菜单/折叠面板/树形/时间线/面包屑/骨架变体/富文本/无限滚动/快捷键/通知中心） | Phase 4 / Phase 5 |
| `references/component-starter-kit.html` | 15 个可复用 B 端组件代码片段（可直接复制） | Phase 4 / Phase 5 |
| `references/icon-reference.md` | 67 B 端 SVG 图标库（Phosphor 42 + IconPark 25） | Phase 4 / Phase 5 |
| `references/design-tokens.css` | 标准化 CSS token 变量（由 generate_tokens_css.py 生成） | Phase 4 / Phase 5 |
| `references/quality-check.js` | 自动化品质审计脚本（13 项检查，浏览器 console 运行） | Phase 6 |
| `references/data-layer.js` | 标准化 localStorage ORM（CRUD + 分页 + 种子数据） | Phase 5 |
| `references/theme-switcher.js` | 运行时主题热切换（开发模式，Ctrl+Shift+T） | Phase 4 可选 |
| `references/design-philosophies.md` | 风格决策树 + 按 Surface 类型推荐 | Phase 3 |
| `templates/DESIGN.md` | Google Labs DESIGN.md 模板 | Phase 3 |
| `templates/brief.md` | 需求 Brief 模板 | Phase 1（从 0 到 1） |
| `templates/review.md` | 质检报告模板 | Phase 4 / Phase 6 |
| `templates/component-spec.md` | 工程交接组件规格文档模板 | Phase 8 |
| `references/harness.md` | 编排协议 + SubAgent prompt 模板 + 文件落盘约定 | 全流程 |
| `references/interview-script.md` | 面试话术模板（含量化指标注入） | Phase 8 |
| `scripts/extract-tokens.py` | HTML CSS token 提取脚本 | Phase 1（存量） |
| `scripts/generate_tokens_css.py` | DESIGN.md → design-tokens.css 生成器 | Phase 4 |
| `references/gallery-generation-pattern.md` | Gallery HTML 文件生成反模式 | 修改画廊文件前必读 |
| `references/b2b-design-trends-2025-2026.md` | 2025-2026 B 端设计趋势调研笔记 | Phase 3 设计定调参考 |
| `references/spu-sku-drawer-pattern.md` | SPU+SKU 右侧抽屉表单模式（服装类目示例） | Phase 4 参考 |
| `references/icon-library-expansion.md` | 图标库扩充策略：IconPark 混合集成指南（v2.5） | 图标库维护 |
| `references/interaction-audit-methodology.md` | 交互模式缺口审计方法论（v2.5） | 资产审查 |

---

## 工作流

严格按 Phase 顺序推进。每个 Phase 完成后确认产物落盘，Checkpoint 必须等用户逐项答复后才继续。

**进度可见性铁律**：Agent 进入每个 Phase 时，必须先口头播报当前进度——"进入 Phase X，正在…"。不要静默执行。用户需要感知 Agent 在做什么、做到哪了。

详细的编排协议、质检分层策略、SubAgent prompt 模板、文件落盘约定，见 `references/harness.md`。下文是 Agent 执行入口。

---

### Phase 0 — Intake（场景识别 + 输出模式）

**目标**：判断场景路径 + 确定输出模式，不落盘任何文件。

**三条路径，可靠性递减**：

| 路径 | 素材 | 可靠性 | 说明 |
|------|------|--------|------|
| **A·HTML 提取**（推荐） | HTML 另存为 / 公开 URL | ⭐⭐⭐ 像素级精确 | 浏览器 `getComputedStyle()` 精确提取 CSS token |
| **B·从 0 到 1**（推荐） | PRD / 需求描述 / 竞品参考 | ⭐⭐⭐ 可控 | Agent 自主生成信息架构 + 设计定调 |
| **C·截图**（兜底） | 仅页面截图，无 HTML | ⭐ 仅提取配色 | 只能提取颜色分布和布局轮廓，**无法识别页面内容** |

**步骤**：

1. 识别用户输入类型，按可靠性优先级引导：
   - 用户给了 URL/HTML → 走 **A·HTML 提取**
   - 用户只给了需求描述 → 走 **B·从 0 到 1**
   - 用户只给了截图 → 先尝试提取配色，若无法判断页面内容则**引导用户提供 HTML 或转为 B 路径**

2. **截图降级策略**（仅截图时）：
   ```
   从截图中我只能提取配色和布局骨架，无法准确判断页面功能和内容。
   
   为了给你最好的效果，二选一：
   · 提供页面的 HTML 另存为（浏览器右键→另存为），我能像素级还原
   · 直接用文字描述你想要的产品功能，我帮你重新设计
   ```
   如果用户坚持用截图 → 仅用提取的配色 token 走 B 路径（从0到1重建，品牌色保留）。

3. 确认输出模式（不让用户选，Phase 0 先记录默认值，Checkpoint 1 再确认）：
   - 默认 **A 单文件 HTML**
   - 如果用户提到"工程化""多页面""组件化"，默认改为 **B React/Vite 工程**

4. 告诉用户："你的场景是 **<路径>**，默认输出 **<A/B>**（Checkpoint 1 可改）。"

**读了什么**：`references/harness.md`

**产出**：无文件。在上下文里记录场景路径和输出模式默认值。

---

### Phase 1 — 素材采集（存量迭代）或 需求梳理（从 0 到 1）

#### 存量迭代路径

**目标**：从现有系统中精确提取设计 token。**全程无需多模态模型。**

**步骤**：

1. 保存用户提供的素材到 `source/` 目录
2. **HTML 另存为（首选，像素级精确）**：
   - HTML 另存为时通常在同目录生成 `*_files/` 文件夹，内含所有外部 CSS。**Agent 必须先读取这些 CSS 文件**，再打开 HTML
   - 在浏览器中打开 `source/original.html`（browser_navigate file:// 路径）
   - 执行 `browser_console` 提取脚本（见下方），提取计算后样式
   - 提取内容：所有 CSS 自定义属性（`--xxx`）、元素实际渲染色值、字体栈、间距、圆角、阴影
   - 写入 `source/tokens.md`
3. **纯截图（仅当无 HTML 时）**：
   - 如果 Agent 有多模态能力：vision 识别配色/字体/间距
   - 如果纯文本模型：结构化询问用户 7 个定向问题（见 `references/harness.md`）
   - 提取结果写入 `source/tokens.md`
4. **公开 URL（备选）**：
   - browser_navigate 打开 URL
   - 执行相同提取脚本
5. 不确定项写入 `source/extraction-notes.md`

**浏览器提取脚本模板**（Agent 在 browser_console 中执行）：

```javascript
// 1. 提取所有 CSS 自定义属性
const vars = {};
const styles = getComputedStyle(document.documentElement);
for (let i = 0; i < styles.length; i++) {
  const name = styles[i];
  if (name.startsWith('--')) vars[name] = styles.getPropertyValue(name).trim();
}

// 2. 提取所有实际使用的色值（去重）
const colors = new Set();
document.querySelectorAll('*').forEach(el => {
  const cs = getComputedStyle(el);
  ['color','backgroundColor','borderColor','boxShadow'].forEach(p => {
    const v = cs[p];
    if (v && v !== 'rgba(0, 0, 0, 0)' && v !== 'transparent') colors.add(v);
  });
});

// 3. 提取字体信息
const fonts = new Set();
document.querySelectorAll('*').forEach(el => {
  fonts.add(getComputedStyle(el).fontFamily);
});
const sizes = new Set();
document.querySelectorAll('h1,h2,h3,h4,p,span,div,button,input,td,th,label,li,a').forEach(el => {
  sizes.add(getComputedStyle(el).fontSize);
});

// 4. 提取间距和圆角
const spacings = new Set();
const radii = new Set();
document.querySelectorAll('*').forEach(el => {
  const cs = getComputedStyle(el);
  ['padding','margin','gap'].forEach(p => {
    const v = cs[p]; if (v && v !== '0px') spacings.add(v);
  });
  const r = cs.borderRadius; if (r && r !== '0px') radii.add(r);
});

// 5. 汇总输出
console.log(JSON.stringify({
  css_variables: vars,
  unique_colors: [...colors].slice(0, 30),
  font_families: [...fonts],
  font_sizes: [...sizes].sort(),
  spacings: [...spacings].slice(0, 20),
  border_radii: [...radii],
}, null, 2));
```

Agent 将 console 输出解析后，按 `templates/DESIGN.md` 格式写入 `source/tokens.md`。

**自查**（内联 5 条）：
- tokens.md 是否完整覆盖 color / font / spacing / radius / shadow？
- 缺失值是否记入了 extraction-notes.md？
- 截图是否覆盖了页面主要区域？
- 截图和 HTML 是否匹配？（不匹配处是否记录？）
- extraction-notes.md 是否记录了交互状态的推测？

**读了什么**：`scripts/extract-tokens.py`（Python 版辅助脚本，等效于上述 JS）

**产出**：`source/screenshot.png`（如有）· `source/original.html`（如有）· `source/tokens.md` · `source/extraction-notes.md`

#### 从 0 到 1 全新路径

**目标**：把模糊需求结构化为可设计的 Brief。

**⚠️ 前置判断 — 信息完备度**：

写 Brief 前，先按 `references/harness.md` §二「信息完备度判断矩阵」评估四要素。如果 ≥2 个要素全依赖 AI 推断，**禁止直接写 brief.md**，必须用以下模板先向用户一次性收集信息：

```
我梳理了你给的信息，还有几处关键决策需要你确认才能继续：

1. 目标用户：这个系统主要是给谁用的？（比如运营专员、仓库管理员、销售经理）
   他们的使用频率和场景是？

2. 功能边界：你最在意的 1-2 个核心功能是什么？
   有没有明确不做的功能？有没有竞品参考（比如"像 XX 产品那样"）？

3. 数据与约束（可跳过）：数据量多大（几十/几百/几千条）？
   有品牌色或 logo 吗？有特殊行业规范吗？

你直接回复就行，我整理成 Brief 后会在 Checkpoint 1 请你逐项确认。
```

收到用户回复后，再进入以下步骤。

**步骤**：

1. 阅读用户给的 PRD / 需求描述 / 竞品参考
2. 按 Brief 模板写 `plan/brief.md`，覆盖四要素：
   - **目标用户**：谁在用？角色 + 场景 + 痛点
   - **核心功能**：P0 必须 / P1 重要 / P2 锦上添花
   - **关键流程**：用户完成核心任务的步骤
   - **约束条件**：技术限制、品牌规范、竞品参考

**自查**（内联 5 条）：
- 四要素是否都覆盖了？有无遗漏需要追问用户的？竞品参考是否分析了？功能优先级是否明确？技术约束是否记录？（B 端复杂场景：权限模型/数据实体/通知/集成点是否已按需补充？）

**读了什么**：`templates/brief.md`

**产出**：`plan/brief.md`

**⚠️ 推断确认门**（仅在 brief.md 中有 `[AI 推断]` 标注时触发）：

brief.md 完成后，如果任何条目标注了 `[AI 推断]`，**暂停进入 Phase 2**，向用户发一条速确认：

```
brief.md 已写好。其中有 N 处是我基于行业惯例推断的：
- <条目1>：<推断值> [AI 推断]
- <条目2>：<推断值> [AI 推断]

这些推断方向没问题？我继续画信息架构图。
```

用户确认（或纠正）后，更新 brief.md，再进入 Phase 2。如果用户给了纠正信息但 brief.md 需要大改 → 改完后再次确认。

如果 brief.md 中没有 `[AI 推断]` 标注（全部来自用户输入），直接进入 Phase 2，无需停顿。

---

### Phase 2 — 现状分析（存量）或 信息架构（从 0 到 1）

#### 存量迭代路径

**目标**：对标最佳实践，识别优化点。

**步骤**：

1. 对照 `source/tokens.md`，逐个维度分析：配色/字体/间距/信息层级/交互状态
2. 每个问题点标注 severity（blocker / major / minor）和建议方向
3. 写入 `plan/gap-analysis.md`

**自查**（内联 4 条）：分析是否基于实际提取的 token？gap 列表是否具体可操作？是否覆盖所有核心场景？非设计人员能否读懂？

**产出**：`plan/gap-analysis.md`

#### 从 0 到 1 全新路径

**目标**：画出信息架构图（强制步骤，不可跳过）。

**步骤**：

1. 基于 `plan/brief.md`，梳理页面拓扑、核心用户路径、数据流
2. 使用 Excalidraw 生成信息架构图
3. 保存为 `plan/information-architecture.excalidraw`

**读了什么**：`references/excalidraw-guide.md`

**产出**：`plan/information-architecture.excalidraw`

**⚠️ IA 速确认**（仅从 0 到 1 路径）：

信息架构图生成后，先让用户瞄一眼再进 Phase 3：

```
信息架构图已生成：plan/information-architecture.excalidraw
（拖入 excalidraw.com 即可查看编辑）

页面结构：[简述拓扑] → 核心路径：[简述流程]

方向没问题？我继续做设计定调。
```

用户确认（或纠正）后进 Phase 3。这是一个轻量确认，不是硬停 Checkpoint——用户可以一句话"继续"就过。

---

### Phase 3 — 设计定调

**目标**：确定设计方向，产出 DESIGN.md 设计 token 规范文件。

**步骤**：

1. 阅读前面 Phase 的所有产物
2. **自主分析**（无需外部 Skill）：
   - 阅读 `references/design-philosophies.md` 中的风格决策树
   - 打开 `references/style-gallery.html`，使用顶部的 Surface 对照表定位 2-3 个候选风格
   - 滚动到对应卡片，对比实时预览 + 暗色效果
   - 如果是存量迭代：基于提取的 token 推荐 2-3 个优化方向
   - 如果是从 0 到 1：基于 brief 中的用户画像 + 功能定位推荐 2-3 个方向
3. 每个推荐方向包含：设计风格名称 + 适用理由 + 风格特点简述
4. **读取 `templates/DESIGN.md`，判断用哪种模式**：

   Agent 读取 YAML front matter 中的 `_source` 和 `_raw_input` 字段：

   **模式 A（用户自有规范）**：`_source: "placeholder"` **不存在**，或 `_raw_input` 有内容 →
   - 用户已修改模板。如果 `_raw_input` 非空：先将其中内容（CSS 变量/Tailwind config/自然语言描述）转译为 YAML token
   - 优先保留用户填入的所有 YAML token，仅对缺失项自动补充
   - 补充项在 DESIGN.md 中标注 `[AI 补充]`
   - 跳过步骤 2-3 的风格选择

   **模式 B（Agent 自主生成）**：`_source: "placeholder"` 存在且 `_raw_input` 为空 →
   - 模板未被修改，需 Agent 自主设计
   - 执行步骤 2-3 的风格选择流程
   - 基于选定的风格生成全新 DESIGN.md

5. 产出 `plan/DESIGN.md`

**自查**（内联 4 条，禁止开 SubAgent）：
1. DESIGN.md 是否包含 colors / typography / spacing / shadows / radius / motion 至少六维度？（B 端场景还需补充 Status & Badging / Data Visualization / Feedback Patterns）
- 选定的风格是否与 `style-gallery.html` 中的预览效果一致？
- 存量迭代：是否保留了原始品牌的标识性元素？
- 从 0 到 1：是否与 brief.md 中的目标用户画像匹配？

**读了什么**：`references/design-philosophies.md` · `references/design-md-guide.md` · `references/style-gallery.html` · `templates/DESIGN.md`

**产出**：`plan/DESIGN.md`

---

### ★ Checkpoint 1 — 方向锁定（硬停，必须等用户答复）

`plan/DESIGN.md` 写完后，**必须停下**，逐项请用户确认。6 条铁律：独立确认、禁止打包、可推荐不替选、全部收齐才继续。

**确认项根据 Phase 3 模式不同**：

**模式 A（用户自有规范）— 精简为 3 项**：

| # | 问什么 | 怎么问 |
|---|---|---|
| 1 | **规范理解确认** | "我从你的 DESIGN.md 中读到：主色 X、字体 Y、…。这些理解对吗？" |
| 2 | **AI 补充项确认** | 列出所有标注了 `[AI 补充]` 的 token，逐项确认 |
| 3 | **输出模式** | A 单文件 HTML / B React/Vite 工程 |

**模式 B（Agent 自主生成）— 完整 5 项**：

| # | 问什么 | 怎么问 |
|---|---|---|
| 1 | **Surface 类型** | Monitor/Operate/Compare/Configure/Decide/Explore/Command，推荐一个，附理由 |
| 2 | **设计参考锚点** | 从 `style-gallery.html` 中推荐一个（用 Surface 对照表定位 2-3 个候选），附理由。**建议用户打开 style-gallery.html 对比视觉效果** |
| 3 | **布局方向** | 侧边栏主导 / 顶部导航 / 分屏双栏 / 画布自由 / Bento Grid / Story-telling / Intent-First。推荐一个，附理由。**建议用户打开 layout-gallery.html 对比** |
| 4 | **迭代激进程度**（仅存量） | 保守 / 中等 / 激进 |
| 5 | **输出模式** | A 单文件 HTML / B React/Vite 工程 |

---

### Phase 4 — First Spread（首屏验证）

**目标**：生成 2-3 个首屏变体，让用户在写完整原型之前先看到方向。

**步骤**：

**模式 A（单文件 HTML）：**

0. **生成 CSS token**：执行 `python scripts/generate_tokens_css.py plan/DESIGN.md`，将输出的 `:root {}` 块嵌入 HTML `<style>` 标签最顶部。这确保 CSS 变量命名标准化。
1. 打开 `references/component-starter-kit.html`，按需选取组件（表格/搜索栏/按钮/抽屉/弹窗等），直接 clone `<template>` 内容到原型中，替换数据占位符。不需要的组件不加载。
2. 基于 DESIGN.md + Checkpoint 1 决策，组装选好的组件，生成首屏 HTML
3. 图标使用 `references/icon-reference.md` 中的内联 SVG（`fill="currentColor"`），禁止使用 emoji 或占位符代替图标
4. **间距规则**：严格遵循 DESIGN.md spacing 体系——同层级元素用 sm/md（8-16px），跨层级用 lg/xl（24-32px）
5. **动效规则**：所有按钮/卡片/输入框 hover 状态统一使用 `transition: all var(--motion-interactive)`，弹窗/抽屉出现使用 `var(--motion-appear)`
5. 生成 2-3 个首屏变体（每个变体使用 Checkpoint 1 选定的不同锚点方向）
6. 每个变体包含：导航 + 核心内容区 + 1-2 个代表性交互组件
7. 参考 `interaction-patterns.html` 确保组件交互状态完整

**模式 B（React/Vite 工程）：**

1. 复制脚手架：`cp -r templates/react-scaffold/ workspace/output/`
2. 用 `plan/DESIGN.md` 中的 token 值更新 `tailwind.config.js` 的颜色/字体/间距/阴影
3. 根据 Checkpoint 1 选定的布局，更新 `src/App.jsx`（顶部导航保留当前结构，侧边栏改为 flex 布局）
4. 在 `src/pages/` 下逐页生成页面组件（参考 Home/List/Detail 模板格式）
5. 在 `src/App.jsx` 的 `<Routes>` 中添加新页面的路由
6. 共享组件（侧边栏/表格/按钮/弹窗）写入 `src/components/`
7. `cd workspace/output && npm install && npm run dev` 验证可运行

**验证（两个模式通用）**——**全程无需多模态模型**：

在浏览器中打开生成的 HTML/React 页面，执行 CSS token 合规审计脚本（browser_console）：

```javascript
// 审计脚本：检查页面 token 是否与 DESIGN.md 一致
// AGENT: 将 DESIGN.md 的 token 值填入 expectedTokens 对象
const expectedTokens = {
  '--color-primary': '#0f172a',
  '--font-size-base': '14px',
  '--spacing-md': '16px',
  // ... 从 DESIGN.md 逐项填入
};

const results = [];
const root = getComputedStyle(document.documentElement);

for (const [token, expected] of Object.entries(expectedTokens)) {
  const actual = root.getPropertyValue(token).trim();
  const match = actual === expected;
  if (!match) results.push({ token, expected, actual, status: 'FAIL' });
}

// 对比度检查（WCAG AA 4.5:1）
document.querySelectorAll('*').forEach(el => {
  const cs = getComputedStyle(el);
  const fg = cs.color, bg = cs.backgroundColor;
  if (bg !== 'rgba(0, 0, 0, 0)' && fg !== 'rgba(0, 0, 0, 0)') {
    // 计算对比度（简化为色值比对）
  }
});

console.log(JSON.stringify({
  token_mismatches: results,
  total_checks: Object.keys(expectedTokens).length,
  pass_rate: ((Object.keys(expectedTokens).length - results.length) / Object.keys(expectedTokens).length * 100).toFixed(1) + '%'
}, null, 2));
```

**审计不通过的处理路径**：

Agent 跑完审计脚本后，根据 `pass_rate` 决定：

| pass_rate | 处理 |
|-----------|------|
| ≥ 90% | ✅ 通过。差异记入 `review/first-spread-review.md`，minor 问题可后续修复 |
| 80%–90% | ⚠️ 就地修复。逐项修 mismatched token，重跑审计直到 ≥ 90%。差异记入 review/ |
| < 80% | ❌ 回退 Phase 3。token 大面积不匹配说明 DESIGN.md 方向有问题，重新设计 |

**质检**：创建 First Spread Reviewer SubAgent（prompt 见 `references/harness.md` §五），产出 `review/first-spread-review.md`。

| Phase 5 | `icon-reference.md` · `interaction-patterns.html` · `plan/DESIGN.md` · 品质自检脚本 | `templates/react-scaffold/`（B 模式）· `plan/page-map.md`（多页） |
| Phase 6 | `plan/DESIGN.md` · 品质自检脚本 · `templates/review.md` | — |
| Phase 7 | `review/final-review.md`（修复清单） | — |
| Phase 8 | `references/interview-script.md` | `output/edit-guide.md` · `output/interview-notes.md` |
**产出**：首屏变体 + `review/first-spread-review.md`

---

### ★ Checkpoint 2 — 首屏验收（硬停）

**如果只有 1 个页面**：CP2 通过后，先执行品质自检（见 §品质标准 A1-C5 和 D1-D4），修复发现的问题，再进入 Phase 8 交付。不跳过质量关。

**如果有 2+ 个页面**：CP2 是方向锚。用户通过后进入 Phase 5，所有后续页面严格沿用 CP2 确认的 token 和 class 模式。

| # | 问什么 | 选项 |
|---|---|---|
| 1 | **验收结论** | 通过（选变体 X）/ 局部修改（附修改点）/ 混合搭配 / 回到 CP1 |
| 2 | **页面数量** | 仅此一页（跳过 Phase 5，直接交付）/ 还有 N 页（进入 Phase 5 全量构建） |

**"混合搭配"说明**：用户可以指定不同变体的不同 Section 做组合（如"A 变体的导航头 + B 变体的表格区 + C 变体的侧边栏"）。Agent 收到后生成混合版本，再回到 CP2 确认。最多来回 2 次。

---

### Phase 5 — Full Build（全量构建）

**目标**：在 CP2 确认的首屏方向基础上，生成完整原型。

**页面拆解**（Agent 在生成前必须先做）：

1. 基于 `plan/brief.md`（从0到1）或 `plan/gap-analysis.md`（存量），列出所有页面
2. **⚠️ 风格锁定**：Phase 5 所有页面必须严格复用 CP2 确认的首屏 CSS token（:root 变量）和组件 class 模式。禁止在后续页面中引入新的颜色/字体/间距变体。导航栏、按钮样式、表格 class 从 Phase 4 原样继承。
3. 判断页面数量，自动选模式：

| 页面数 | 模式 | 方案 |
|--------|------|------|
| 1-2 页 | A 单文件 | 单 HTML，section 之间用 `#` 锚点导航 |
| 3-5 页 | A 多页（hash 路由） | 单 HTML，`#list`/`#detail`/`#form`/`#settings`，JS 切换可见区域 |
| 6+ 页 | B React 工程 | `templates/react-scaffold/` 脚手架，组件化构建 |

3. **如果选了 A 多页**：
   - 写 `plan/page-map.md`：列出每个 `#route` → 页面标题 → 主要内容
   - 生成统一 `<nav>` 组件（所有页面共用）
   - 用 JS hashchange 事件实现路由切换
   - 表单页面保留 dirty-check 拦截

4. **如果选了 B React**：
   - 复制 `templates/react-scaffold/` 到 `workspace/`
   - 在 `src/pages/` 下逐页生成组件
   - `App.jsx` 中配置 React Router 路由
   - 共享组件（Nav/Button/Table/Modal）放 `src/components/`

**逐页生成**：

5. **数据层**：使用 `references/data-layer.js` 管理原型数据——`defineModel()` 定义数据模型，`seed()` 写入种子数据（12-20 条真实感中文数据），`query()`/`create()`/`update()`/`remove()` 处理 CRUD。禁止每次手写 localStorage 逻辑。
6. 按语义分组（导航→列表→详情→表单→设置），逐页生成。组件复用 `references/component-starter-kit.html` 中的模板。
7. 每个页面遵循：
   - 图标从 `references/icon-reference.md` 复制 SVG
   - 交互模式从 `references/interaction-patterns.html` 提取
   - 设计 token 严格遵循 `plan/DESIGN.md`
7. **页面间一致性**：相同的导航、按钮样式、表格/表单 class 模式
8. **全部页面生成完毕后**，浏览器打开完整原型，执行品质自检脚本（见 §品质标准）

**读了什么**：`references/icon-reference.md` · `references/interaction-patterns.html` · `plan/DESIGN.md` · 品质自检脚本 · `templates/react-scaffold/`（B 模式）· `plan/page-map.md`（A 多页）

**产出**：完整原型（`output/`）+ 自检结果 + `plan/page-map.md`（多页时）

---

### Phase 6 — Final Review（终审）

**目标**：三视角审查完整原型，确保交付质量。**全程走文件协议，不依赖多模态模型。**

Agent 自己完成三视角审查，将发现的问题写入 `review/final-review.md`：

**1. Editorial+（信息架构视角）**：

| 检查项 | 方法 |
|--------|------|
| 核心操作 3 秒定位？ | 打开页面，视线扫顶部区域，最突出按钮是否最高频操作 |
| 信息层级清晰？ | 标题→副标题→内容区层级是否递进正确 |
| 页面间导航一致？ | 切换页面，导航位置/样式/激活态是否不变 |
| 操作路径最短？ | 从列表到详情到编辑，每次多一步就问"能合并吗" |
| 命名无歧义？ | 按钮/标签/表头文案是否业务用户可理解 |

**2. Visual+（视觉一致性视角）**：

| 检查项 | 方法 |
|--------|------|
| CSS token 合规 | 执行 Phase 4 自检脚本，扩展到全量 token |
| 组件风格一致 | 同类型 button/table/form 是否使用相同 class 模式 |
| 对比度合格 | 所有 text-bg 组合 ≥ WCAG AA 4.5:1 |
| touch target ≥ 44px | 浏览器 inspect 交互元素尺寸 |
| 无 AI Slop | 检查无意义装饰元素、雷同布局姿态 |

**3. Technical+（代码质量视角）**：

| 检查项 | 方法 |
|--------|------|
| HTML 语义化 | `<nav>/<main>/<section>/<table>/<form>` 占比 vs `<div>` |
| ARIA 覆盖 | `aria-label`/`role` 是否覆盖所有交互元素 |
| JS 无报错 | 浏览器 console 检查 |
| 表单状态完整 | loading/empty/error/成功反馈/unsaved-guard |

**4. 每个问题标注**：
   - **severity**：`🔴 blocker`（功能不可用）/ `🟡 major`（体验问题）/ `🔵 minor`（可后续）
   - **位置**：页面/组件

**5. 自动化品质审计**：在浏览器 console 注入 `references/quality-check.js`，执行 `runQualityCheck()`。将输出的 JSON（包含 verdict / summary / checks / metrics）中：
   - `metrics` 字段写入 `review/final-review.md` 的「量化指标」段
   - `checks` 中 status 为 `warn` 或 `fail` 的项标注为修复项

**verdict**：`pass` / `conditional-pass` / `fail`

**产出**：`review/final-review.md`（含量化审计结果）

---

### Phase 7 — Repair（修复）

**目标**：最小切片修复终审发现的问题，不做波及式重构。

1. 读取 `review/final-review.md`，按 severity 排序：blocker → major → minor
2. **最小切片原则**：只修被标记的具体行，不顺手改别的
3. 每修一组问题 → 浏览器验证无回归 → 再修下一组
4. 修复完成后，在 `review/final-review.md` 中标注每个问题的修复状态
5. 有修复操作时生成 `review/repair-log.md`（修复内容 + 验证截图说明）

**产出**：`review/repair-log.md`（有修复时）+ 修订版 `review/final-review.md`

---

### ★ Checkpoint 3 — 交付确认（硬停，必须等用户答复）

终审修复完成后，**必须停下**，请用户确认：

| # | 问什么 | 选项 |
|---|---|---|
| 1 | **交付决策** | 通过导出 / 再修几个点 / 暂停 |

---

### Phase 8 — Delivery（交付）

**目标**：交付原型 + 编辑说明 + 面试话术 + 工程交接规格。

1. 确认 `output/` 下原型完整可用（所有页面可访问、所有交互正常）
2. 生成 `output/edit-guide.md`：编辑说明——改了哪些文件、如何改设计 token、如何加新页面
3. **生成 `output/component-spec.md`**（工程交接规格文档）：
   - 从 `review/final-review.md` 提取 quality-check.js 审计结果和组件清单
   - 从 data-layer.js `defineModel()` 调用提取数据模型和字段定义
   - 从 `design-tokens.css` 提取设计 token 速查表
   - 按 `templates/component-spec.md` 模板填充——每个组件标注位置/状态/数据契约/交互行为/无障碍要求
4. 生成 `output/interview-notes.md`——5 段面试话术，从 Phase 0→7 的实际决策记录中提取素材，**量化指标从 quality-check.js 输出注入**（见 `references/interview-script.md` 模板）：

| # | 话题 | 素材来源 | 量化数据 |
|---|------|---------|----------|
| 1 | 解决了什么问题 | Phase 1 brief.md 的核心功能 | 品质审计 verdict + 检查项总数 |
| 2 | 为什么选这个风格和布局 | Checkpoint 1 决策 + DESIGN.md | CSS token 合规率 + 覆盖域数 |
| 3 | 最关键的交互在哪里 | Phase 4/5 设计细节 | 交互 handler 覆盖率 + 状态覆盖数 |
| 4 | 品质怎么保证的 | Phase 6 quality-check.js 输出 | 全量 metrics（合规率/ARIA/emoji/对比度） |
| 5 | 如果多2周会做什么 | Phase 6 warn/fail 项 | warn/fail 项作为改进优先级依据 |

**读了什么**：`references/interview-script.md` · `templates/component-spec.md`

---

## 品质标准（贯穿所有 Phase）

以下 5 个维度、19 条规则是原型交付的硬性底线。Agent 在 Phase 4/5 构建原型和 Phase 6 终审时必须逐条自检。

### A. 设计一致性

| # | 规则 | 自检方式 |
|---|------|----------|
| A1 | 每个颜色、间距、字号都有 DESIGN.md 中的 token 支撑。间距遵循模块化体系（同层级 sm/md，跨层级 lg/xl）。 | 搜索 CSS 中是否出现 token 之外的颜色值（`#` 开头且不在 :root 中定义）；搜 `px` 值是否全部来自 var(--spacing-*) |
| A2 | 信息层级优先于视觉装饰 — 用户 3 秒内能找到核心操作 | 打开页面扫一眼：最突出的按钮是不是最高频操作 |
| A3 | HTML 语义化标签（`<nav>/<main>/<section>/<table>/<form>`），不用全 `<div>` | 检查 `<div>` 占比，导航区/主内容区/表单区是否有语义标签 |
| A4 | 所有 token 通过 CSS 变量引用，无硬编码色值/字号/间距 | CSS 中搜 `#[0-9a-fA-F]{3,6}` 和 `px`，确认都在 `var(--…)` 内 |

### B. 操作边界兜底

| # | 规则 | 自检方式 |
|---|------|----------|
| B1 | 破坏性操作（删除/清空/下线）必须二次确认 | 逐按钮检查：含"删除""清空""移除""下线"字的 onClick handler 是否触发了 confirm 弹窗 |
| B2 | 表单/抽屉有未保存内容时，关闭前拦截提示 | 检查所有关闭路径（关闭按钮、点击遮罩、ESC 键）→ 是否检测 dirty flag |
| B3 | 数据操作失败时给可见错误反馈（try-catch + toast） | 检查所有 save/fetch 调用是否有 error 分支 |
| B4 | 批量操作前告知影响范围（"确定对 N 条记录执行…？"） | 检查 batch 操作的确认文案是否动态包含选中数量 |

### C. 输入约束与数据质量

| # | 规则 | 自检方式 |
|---|------|----------|
| C1 | 枚举值用选择器（select/combobox/datalist），不用自由文本 | 扫所有 `<input type="text">`，判断字段语义是否是枚举（类目/状态/颜色/尺码/性别…） |
| C2 | 数值字段限制合理范围（min/max/step） | 检查所有 `<input type="number">` 是否有 min/max |
| C3 | 必填字段有明确视觉标识（红色星号 `*` 或 label 标注"必填"） | 检查表单 label 中是否出现 `*` 或 `.req` |
| C4 | 提交前全量校验 + 逐字段实时提示 | 检查 save 函数是否有 validate 步骤，触发 toast 是否点名具体缺失字段 |
| C5 | 数据展示无逻辑冲突——同一数据源在不同位置的显示值一致，无字段意外重复或遗漏 | 逐 section 检查：同一字段（如商品名/金额/状态）是否在不同卡片/表格中出现冲突值或重复渲染 |

### D. 反馈闭环

| # | 规则 | 自检方式 |
|---|------|----------|
| D1 | 每个可交互元素触发后都有可感知的响应 | 逐按钮/链接扫一遍：无 handler 的交互元素是 bug |
| D2 | 暂不可用的功能给明确提示（toast "功能开发中"），不静默 | 检查所有 `href="#"` / `onclick=""` 的无操作元素 |
| D3 | 异步操作有过渡态（按钮变"保存中…" + disabled） | 检查 save/submit 函数是否在开始时 disable 按钮、结束时恢复 |
| D4 | 成功/失败有差异化反馈（绿色 vs 红色 toast） | 检查 toast 函数是否接受 type 参数且有对应颜色 |

### E. 组件状态完整

| # | 规则 | 自检方式 |
|---|------|----------|
| E1 | 每个交互组件至少覆盖 default / hover / active / disabled 四态 | CSS 中搜 `:hover` `:active` `:disabled`，确认关键组件（按钮/输入框/行）都有 |
| E2 | 数据展示组件加 loading / empty / error 三态 | 检查表格/列表/卡片区是否有骨架屏或 loading 占位、空数据提示、错误重试 |
| E3 | 触控目标 ≥ 44×44px（移动端）或 ≥ 24×24px（桌面端） | 检查最小按钮/图标的 padding+尺寸 |

---

### 自检审计脚本

Agent 完成原型后，在浏览器 console 中执行以下脚本，逐条输出结果：

```javascript
// ══ prototype-harness 品质自检脚本 ══
(function(){
  var r = [];
  var style = document.querySelector('style');
  var cssText = style ? style.textContent : '';
  
  // A1: Hardcoded colors outside :root
  var hexColors = cssText.match(/#[0-9a-fA-F]{3,6}/g) || [];
  var rootVars = (cssText.match(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,6})/g) || []).map(function(m){return m.split(':')[1].trim();});
  var hardcoded = hexColors.filter(function(c){return rootVars.indexOf(c)===-1;});
  r.push('A1 硬编码色值: ' + (hardcoded.length ? hardcoded.join(', ') : '✅ 无'));
  
  // A3: Semantic tags
  var semantic = document.querySelectorAll('nav,main,section,form').length;
  var divs = document.querySelectorAll('div').length;
  r.push('A3 语义标签: ' + semantic + ' (div占比 ' + (divs/(divs+semantic)*100).toFixed(0) + '%)');
  
  // B1: Destructive ops with confirm
  var delBtns = Array.from(document.querySelectorAll('button,a')).filter(function(el){
    var t = (el.textContent||'').trim();
    return /删除|清空|移除|下线/.test(t);
  });
  var unconfirmed = delBtns.filter(function(el){
    var h = el.getAttribute('onclick')||'';
    return !/confirm/i.test(h);
  });
  r.push('B1 破坏性操作: ' + delBtns.length + '个, ' + (unconfirmed.length ? unconfirmed.length + '个缺确认 ⚠️' : '✅ 全部有确认'));
  
  // C1: Enum fields as free text
  var textInputs = document.querySelectorAll('input[type="text"]:not([placeholder*="搜索"]):not([placeholder*="名称"]):not([placeholder*="描述"]):not([placeholder*="URL"])');
  var enumKeywords = /颜色|尺码|类目|分类|状态|性别|季节|品牌/;
  var freeEnum = Array.from(textInputs).filter(function(inp){
    var label = (inp.closest('.form-group')||{}).textContent||'';
    return enumKeywords.test(label);
  });
  r.push('C1 枚举字段用自由文本: ' + (freeEnum.length ? freeEnum.length + '个 ⚠️' : '✅ 无'));
  
  // C3: Required field markers
  var required = document.querySelectorAll('.req, [required], [aria-required="true"]').length;
  var labelsWithAsterisk = Array.from(document.querySelectorAll('label')).filter(function(l){return l.textContent.includes('*');}).length;
  r.push('C3 必填标识: ' + (required + labelsWithAsterisk > 0 ? (required + labelsWithAsterisk) + '处 ✅' : '⚠️ 无必填标识'));
  
  // D2: Dead links/buttons  
  var dead = Array.from(document.querySelectorAll('a[href="#"]:not([onclick]), button:not([onclick]):not([type="submit"]):not([type="button"])')).length;
  r.push('D2 死链接/无响应按钮: ' + (dead ? dead + '个 ⚠️' : '✅ 无'));
  
  // E1: Interactive states
  var hoverRules = (cssText.match(/:hover/g)||[]).length;
  var activeRules = (cssText.match(/:active/g)||[]).length;
  var disabledRules = (cssText.match(/:disabled/g)||[]).length;
  r.push('E1 交互态CSS: hover×' + hoverRules + ' active×' + activeRules + ' disabled×' + disabledRules);
  
  // E2: Data states
  var hasEmpty = !!document.querySelector('.empty-state,[class*="empty"]');
  var hasLoading = cssText.includes('loading') || cssText.includes('skeleton') || cssText.includes('spinner');
  r.push('E2 数据三态: empty=' + hasEmpty + ' loading=' + hasLoading);
  
  console.log('═══ 品质自检结果 ═══\n' + r.join('\n'));
  return r.join('\n');
})();
```

Agent 跑完脚本后，对每个 ⚠️ 项评估：属于原型可接受范围 → 记录原因；属于疏漏 → 立即修复。

---

## 参考文件加载指南

| 阶段 | 必读 | 按需 |
|------|------|------|
| Phase 0 | `references/harness.md` | `references/style-gallery.html` · `layout-gallery.html`（CP1 视觉对比） |
| Phase 1 存量 | `scripts/extract-tokens.py` | — |
| Phase 1 从0到1 | `templates/brief.md` | — |
| Phase 2 从0到1 | `references/excalidraw-guide.md` | — |
| Phase 3 | `design-philosophies.md` · `design-md-guide.md` · `style-gallery.html` | `templates/DESIGN.md` |
| Phase 4 | `icon-reference.md` · `interaction-patterns.html` · SubAgent prompt（harness.md §5） | `templates/react-scaffold/`（B 模式） |
| Phase 5 | `icon-reference.md` · `interaction-patterns.html` · `plan/DESIGN.md` · 品质自检脚本 | `templates/react-scaffold/`（B 模式）· `plan/page-map.md`（多页） |
| Phase 6 | `plan/DESIGN.md` · 品质自检脚本 · `templates/review.md` | — |
| Phase 7 | `review/final-review.md`（修复清单） | — |
| Phase 8 | `references/interview-script.md` | `output/edit-guide.md` · `output/interview-notes.md` |

---

## 推荐配合使用

以下工具非依赖，与产出兼容：

| 工具 | 用途 |
|------|------|
| **[Excalidraw](https://excalidraw.com)** | 编辑 `.excalidraw` 信息架构图 |
| **[Google Stitch](https://stitch.withgoogle.com)** | DESIGN.md 可视化编辑 |
| **[ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** | 67 设计风格 BM25 搜索引擎。非依赖，自带 13 风格已覆盖 B 端核心场景 |
