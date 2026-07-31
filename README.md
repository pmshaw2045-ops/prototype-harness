# Prototype Harness

> 在你的 AI Agent 里描述产品需求，拿回一份能交付的高质量 B 端原型。
>
> 不是「AI 做的还行」那种水平——是每个设计决策都有理由、每个 token 都可追溯。

[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Agent-Agnostic](https://img.shields.io/badge/agent-agnostic-blue)]()
[![Self-Contained](https://img.shields.io/badge/zero-deps-success)]()
[![Pure-Text OK](https://img.shields.io/badge/pure--text--model-✓-blueviolet)]()

---

## 这是什么

**prototype-harness** 是一个 AI Agent Skill，专门用于生成高质量的 B 端产品原型（单文件 HTML 或 React 工程）。

它解决的核心问题：**AI 生成的原型「细节不受控」**——布局千篇一律、设计缺乏品味、交互细节无法精准干预。

解决方式：借鉴 Harness 编排模式，把原型生成拆成**带硬停检查点的分阶段流程**——方向锁定 → 首屏验证 → 全量构建 → 质检修复 → 交付话术。每个检查点锁定一批设计自由度，确保 AI 的搜索空间逐层收缩。

**一个例子**：用户说"做个服装商品管理系统，支持 SPU+SKU 的增删改查，用右侧抽屉承载表单"→ 完整的原型输出见 [`examples/product-manager.html`](examples/product-manager.html)。

### 🎬 真实效果

打开 [`references/kitchen-sink.html`](references/kitchen-sink.html) 可交互预览全部场景。以下为部分典型 B 端场景的原型截图：

![客户成功工作台](screenshots/客户成功工作台.jpg)
*Modern SaaS 风格 · 侧边栏 · 多页路由 · 11行数据表格 + 活动时间线*

![智能助手](screenshots/智能助手.jpg)
*AI-Native 风格 · 会话面板 + 客户上下文 + 来源引用 + 建议操作*

![金融终端](screenshots/金融终端.jpg)
*Financial Dashboard · Ticker 滚动条 · SVG 迷你走势 · 8只股票持仓*

![Agent工作流](screenshots/Agent工作流.jpg)
*Linear Minimal 风格 · 节点画布 + SVG 连线 + 节点面板 + 属性配置*

> 所有截图由 prototype-harness Skill 自动生成，零外部依赖，纯文本模型可用。

## 能力一览

| 场景 | 输入 | 输出 | 可靠性 |
|------|------|------|--------|
| **HTML 提取（推荐）** | HTML 另存为 / 公开 URL | 保留品牌一致性的改版原型 | ⭐⭐⭐ 像素级 |
| **从 0 到 1（推荐）** | PRD / 需求描述 / 竞品参考 | 信息架构 → 设计定调 → 原型 | ⭐⭐⭐ 可控 |
| **截图（兜底）** | 仅页面截图 | 提取配色后重建（无法识别内容） | ⭐ 仅配色 |

## 为什么选它

- **反 AI Slop**：每个颜色、间距、布局选择都有 DESIGN.md 中的 token 支撑，不是「觉得好看」
- **你的决策你做主**：3 个硬停检查点，AI 推荐但不替选
- **面试级话术**：原型自动附带设计决策说明——面试官想看的是你做决策的逻辑。v2.4.0 话术含量化数据（CSS token 合规率/ARIA 覆盖率/组件状态数）
- **品质可验证**：13 项自动化品质审计脚本（quality-check.js），浏览器 console 一键运行。不是「我觉得好」，是数据说话
- **工程可交接**：交付物不只是原型——还包括组件规格文档（component-spec.md，含 states/props/数据契约）+ 标准化 CSS token 文件（design-tokens.css）+ 可复用组件库（component-starter-kit.html）。PM 验证完原型 → 开发团队直接拿到完整的设计契约
- **跨 Agent 通用**：Claude Code / Codex / Cursor / Hermes / Gemini CLI 都能装
- **纯文本模型可用**：CSS token 审计替代视觉识别，hex 色值、px 间距精确到原始值。多模态是加分项，不是必需品
- **零外部依赖**：设计资产全部内置（风格/布局/交互组件/图标/组件库/数据层/审计脚本），无需任何外部 Skill
- **MIT 开源**：个人和商用都免费

## 快速开始

### 1. 安装

```bash
git clone https://github.com/<your-org>/prototype-harness
```

**无需安装任何外部依赖。** 所有设计资产随 Skill 一起分发。可选运行 `bash scripts/setup.sh` 查看环境建议。

### 2. 在 Agent 中使用

将 `SKILL.md` 放到你的 Agent skills 目录：

```bash
# Claude Code
cp SKILL.md ~/.claude/skills/prototype-harness/

# Hermes
cp SKILL.md ~/.hermes/profiles/default/skills/prototype-harness/

# Codex
cp SKILL.md ~/.codex/skills/prototype-harness/

# Cursor
cp SKILL.md ~/.cursor/skills/prototype-harness/
```

### 3. 开始生成原型

在 Agent 中对话：

```
我有一张深绘 DEEPDRAW 的页面截图，帮我优化这个页面的信息架构
```

```
我要做一个客户成功平台的工作台原型，核心功能是客户健康度监控 + 续约预警
```

## 工作流

```
Phase 0  场景识别        →  存量迭代 / 从0到1
Phase 1  素材采集        →  截图分析 + token 提取 / 需求梳理
Phase 2  现状分析        →  gap-analysis / 信息架构图
Phase 3  设计定调        →  DESIGN.md 设计token规范
 ★ CP1   方向锁定        →  6项确认（硬停，用户逐项确认后才继续）
Phase 4  首屏验证        →  2-3 变体 + CSS审计 + SubAgent质检
 ★ CP2   首屏验收        →  通过/局部修改/混合搭配（硬停）
Phase 5  全量构建        →  页面拆解（单HTML/hash路由/React工程）+ 逐页生成
Phase 6  终审            →  三视角审查（Editorial/Visual/Technical）+ severity 标注
Phase 7  修复            →  最小切片修复 + 回归验证
 ★ CP3   交付确认        →  硬停（通过/再修/暂停）
Phase 8  交付            →  原型 + 编辑说明 + 5段面试话术
```

Phase 0-8 完整覆盖从需求到交付的全流程。

## 目录结构

```
prototype-harness/
├── SKILL.md                       ← Agent 执行入口
├── README.md                      ← 本文件
├── CHANGELOG.md                   ← 版本历史
├── LICENSE                        ← MIT
├── CONTRIBUTING.md                ← 贡献指南
├── examples/                      ← 示例原型输出
│   └── product-manager.html       ← 服装商品管理系统（SPU+SKU CRUD）
├── references/                    ← 编排协议 + 工具指南 + 组件库
│   ├── harness.md                 ← Phase/Checkpoint 编排框架
│   ├── style-gallery.html         ← 15 种设计风格视觉预览
│   ├── layout-gallery.html        ← 7 种布局方向视觉预览
│   ├── interaction-patterns.html  ← 27 类交互组件参考
│   ├── component-starter-kit.html ← NEW: 15 个可复用 B 端组件代码片段
│   ├── kitchen-sink.html          ← 风格/布局/场景全量组合预览
│   ├── icon-reference.md          ← 42 B 端 SVG 图标库
│   ├── design-philosophies.md     ← 风格决策树
│   ├── design-md-guide.md         ← DESIGN.md 规范使用指南
│   ├── excalidraw-guide.md        ← Excalidraw 信息架构指南
│   ├── interview-script.md        ← 面试话术模板（v2.4.0 量化升级）
│   ├── design-tokens.css          ← NEW: 标准化 CSS token 变量
│   ├── quality-check.js           ← NEW: 13 项自动化品质审计脚本
│   ├── data-layer.js              ← NEW: 标准化 localStorage ORM
│   └── theme-switcher.js          ← NEW: 运行时主题热切换
├── templates/                     ← 模板
│   ├── brief.md                   ← 需求 Brief 模板
│   ├── DESIGN.md                  ← 设计 token 模板
│   ├── review.md                  ← 质检报告模板
│   ├── component-spec.md          ← NEW: 工程交接组件规格文档模板
│   └── react-scaffold/            ← Vite + React + Tailwind 脚手架
├── scripts/                       ← 工具脚本
│   ├── setup.sh                   ← 环境检测
│   ├── extract-tokens.py          ← CSS token 提取
│   ├── generate_tokens_css.py     ← NEW: DESIGN.md → design-tokens.css 生成器
│   └── generate_style_gallery.py  ← 风格画廊生成器
└── .github/                       ← 社区模板
    ├── ISSUE_TEMPLATE/
    └── PULL_REQUEST_TEMPLATE.md
```

## 环境要求

**对纯文本模型完全可用。** 所有视觉分析已替换为浏览器编程化提取 + CSS token 合规审计。

| Phase | 推荐能力 | 纯文本模型方案 |
|-------|----------|---------------|
| Phase 1 存量 | 浏览器工具 | `getComputedStyle()` 编程提取 CSS token |
| Phase 4 验证 | 浏览器工具 | CSS token 合规审计脚本 |
| Phase 6 终审 | 浏览器工具 | 自动化 CSS 审计 + ARIA 扫描 |

纯文本模型可用的原因：我们不"看"截图——我们在浏览器中打开 HTML，用 JS 提取计算后样式。hex 色值、px 间距、字重数值全部精确到原始值。多模态模型的作用降级为"锦上添花"。

## FAQ

### 和直接 prompt ChatGPT/Claude 生成原型有什么区别？

直接 prompt 的问题是「细节不受控」——AI 会给你一个看起来不错但每个设计决策都无法追溯的页面。prototype-harness 通过 Phase/Checkpoint 编排逐层锁定设计自由度：先定 Surface 类型 → 选定风格 → 确认布局 → 生成首屏变体验收 → 全量构建。每个环节的决策都有 DESIGN.md 中的 token 做依据。

### 需要什么模型？

任何能运行 Agent Skill 的模型都行。视觉能力是加分项（可以看图识别风格），但不是必需品——纯文本模型通过浏览器 `getComputedStyle()` 提取 CSS token，比"看图猜色"更精确。

### 能生成什么类型的产品？

B 端产品原型：后台管理系统、SaaS 工具、数据看板、配置平台、工作台、AI Copilot 界面等。不支持营销落地页、游戏界面、纯表单 CRUD 页面。

### 和 Figma/Sketch 有什么区别？

Figma 是设计工具，出的是设计稿。prototype-harness 出的是**可交互的 HTML 原型**——你在浏览器里点按钮、填表单、看状态切换。适合面试展示、团队评审、开发参考。

v2.4.0 起，交付物还包括**工程交接规格**（component-spec.md）——组件 states/props/数据契约/无障碍要求一目了然，开发团队不用反复确认设计意图。

### 原型验证完后怎么给开发团队？

运行 quality-check.js 拿到品质审计报告（13 项自动化检查），Phase 8 会自动生成 component-spec.md——包含所有组件的设计 token、状态列表、数据字段、交互行为。开发者可以直接对照实现。详见 `templates/component-spec.md`。

### 怎么证明原型品质不是「我觉得好」？

在浏览器 console 注入 `references/quality-check.js`，执行 `runQualityCheck()`。13 项自动检查包括：CSS token 合规率、emoji 检测、交互 handler 覆盖率、状态覆盖数、触控目标尺寸等。输出结构化 JSON——面试时可以说「token 合规率 100%，ARIA 覆盖率 94%」而不是「我觉得做得不错」。

### 一定要用 Agent 推荐的风格吗？我想用自己的设计规范。

不需要。直接修改 `templates/DESIGN.md` 中的 YAML 值——把你的品牌色、字体、间距、圆角填进去。Phase 3 会检测到模板已被修改，跳过风格选择直接用你的 token。未填的 token 由 Agent 自动补充。

### 一定要用 Hermes Agent 吗？

不需要。SKILL.md 是一个纯文本文件，Claude Code、Codex、Cursor、Gemini CLI 都能直接加载。Excalidraw 图用开放 JSON 格式，DESIGN.md 是 Google Labs 开放标准。

## 推荐配合使用

- **[Google Stitch](https://stitch.withgoogle.com)** — 将 DESIGN.md 导入进行可视化编辑
- **[Excalidraw](https://excalidraw.com)** — 打开 `.excalidraw` 信息架构图编辑

## 许可

MIT License — 随便用，随便改，随便商用。详见 [LICENSE](LICENSE)。

## 贡献

欢迎 Issue 和 PR。详见 [CONTRIBUTING.md](CONTRIBUTING.md)。
