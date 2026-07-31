# prototype-harness 编排协议

> 本文定义了 prototype-harness 的 Phase/Checkpoint 编排框架、质检分层策略、文件落盘约定和决策铁律。
> SKILL.md 是 Agent 的执行入口，本文是 SKILL.md 的工程参考——Agent 不需要一次读完，按各 Phase 渐进加载。

---

## 一、工作流总览

```
Phase 0  Intake              场景识别（存量迭代 / 从0到1）+ 输出模式（A单HTML / B React工程）
   │
   ├─ 存量迭代 ──────────────────────┐
   │                                │
   ▼                                ▼
Phase 1  素材采集                  Phase 1  需求梳理
   │  source/screenshot.png         │  plan/brief.md
   │  source/tokens.md              │
   ▼                                ▼
Phase 2  现状分析                  Phase 2  信息架构 ★
   │  plan/gap-analysis.md          │  plan/information-architecture.excalidraw
   │                                │
   └──────────┬─────────────────────┘
              ▼
Phase 3  设计定调
   │  读取 _source / _raw_input：用户已改 → 模式A，默认 → 模式B
   │  design-md skill → DESIGN.md
   │
Checkpoint 1 ★ 【硬停】
   │  逐项确认（Mode A: 3项 / Mode B: 6项）——方向锁定
   │
Phase 4  First Spread
   │  Agent 自主生成首屏 2-3 变体
   │  CSS token 合规审计 + 交互验证
   │  First Spread Reviewer SubAgent → review/first-spread-review.md
   │
Checkpoint 2 ★ 【硬停】
   │  逐项确认 2 件事（验收结论 + 页面数量）
   │  单页 → 品质自检 → Phase 8 · 多页 → 进 Phase 5
Phase 5  Full Build
   │  页面拆解（1-2页→单HTML, 3-5页→hash路由, 6+→React工程）
   │  逐页生成 + 页面间一致性 + 自检脚本
   │
Phase 6  Final Review
   │  Agent 三视角审查（Editorial+/Visual+/Technical+）
   │  产出：review/final-review.md（每问题 severity + location + verdict）
   │
Phase 7  Repair
   │  按 blocker→major→minor 最小切片修复 + 回归验证
   │
Checkpoint 3 ★ 【硬停】
   │  交付确认（通过 / 再修 / 暂停）
   │
Phase 8  Delivery
   │  交付原型 + 编辑说明 + 5段面试话术（从实际决策提取）
```

---

## 二、信息完备度判断（Phase 1 前置）

写 brief.md 之前，先评估用户输入的信息完备度。四要素各有不同的获取策略：

| 要素 | 可推断（AI 自主填） | 必须确认（反问用户） | 判定标准 |
|------|---------------------|------------------------|----------|
| **目标用户** | 从行业常识推断角色名（如"订单管理系统→运营/仓管"） | 角色具体职责、使用频率、技术水平 | 用户提到了具体角色名即可推断，否则反问 |
| **核心功能** | 从产品名推断通用 CRUD 模块 | 差异化功能定位、功能优先级（P0/P1/P2） | 用户至少说出了 2 个具体功能，否则反问 |
| **关键流程** | 从功能倒推标准业务流程 | 特殊业务规则、审批流、异常路径 | 通用产品可推断，垂直行业必须反问 |
| **约束条件** | 默认桌面端 Web、现代浏览器、无框架限制 | 品牌色/logo、竞品参考、数据量级、权限复杂度 | 全部默认值需在 brief.md 中标注 `[AI 推断]` |

**铁律**：
- AI 推断的值必须在 brief.md 中**显式标注 `[AI 推断]`**，不得伪装成用户原意
- 标注了 `[AI 推断]` 的条目在 Checkpoint 1 时作为独立确认项呈现
- 如果四要素中有 ≥2 个要素全部依赖推断，**禁止直接写 brief.md**，必须先按 SKILL.md §Phase 1 中的结构化提问模板向用户一次性收集信息

---

## 三、文件落盘约定

原型生成的过程状态必须落盘为文件——**不要只依赖聊天上下文记决策**。工作区结构：

```
<workspace>/
  source/
    screenshot.png              # Phase 1 存量：用户提供的页面截图
    original.html               # Phase 1 存量：HTML 另存为（如有）
    tokens.md                   # Phase 1 存量：从 HTML 提取的 CSS token
    extraction-notes.md         # Phase 1 存量：提取过程的不确定项 + 决策记录

  plan/
    brief.md                    # Phase 1 从0到1：结构化需求 Brief
    information-architecture.excalidraw  # Phase 2 从0到1：Excalidraw 信息架构图
    gap-analysis.md             # Phase 2 存量：现状与最佳实践差距分析
    DESIGN.md                   # Phase 3：Google Labs DESIGN.md 设计token规范

  output/                       # Phase 4+：原型产物（视输出模式而定）
    index.html                  # A 模式：单文件 HTML 原型
    src/                        # B 模式：React/Vite 工程
      App.tsx
      components/
      ...

  review/
    first-spread-review.md      # Phase 4：首屏质检（SubAgent）
    final-review.md             # Phase 6：终审质检（SubAgent）
    repair-log.md               # Phase 7：修复记录（仅有修复时写）

  assets/                       # 用户提供的品牌素材
    logo.png
    brand-colors.png
    ...
```

### 文件创建时机

| 文件 | 创建 Phase | 谁创建 |
|---|---|---|---|
| `source/screenshot.png` | Phase 1 存量 | 用户提供 / Agent 保存 |
| `source/original.html` | Phase 1 存量 | 用户提供 |
| `source/tokens.md` | Phase 1 存量 | 主 Agent（内联自查） |
| `source/extraction-notes.md` | Phase 1 存量 | 主 Agent |
| `plan/brief.md` | Phase 1 从0到1 | 主 Agent |
| `plan/information-architecture.excalidraw` | Phase 2 从0到1 | 主 Agent（借助 excalidraw skill） |
| `plan/gap-analysis.md` | Phase 2 存量 | 主 Agent |
| `plan/DESIGN.md` | Phase 3 | 主 Agent |
| `output/design-tokens.css` | Phase 4 | `scripts/generate_tokens_css.py` |
| `output/` 脚手架 | Phase 4 | 主 Agent（首屏生成后） |
| `review/first-spread-review.md` | Phase 4 | First Spread Reviewer SubAgent |
| `review/final-review.md` | Phase 6 | 主 Agent（含量化审计结果） |
| `review/repair-log.md` | Phase 7 | 主 Agent（仅有修复时） |
| `output/component-spec.md` | Phase 8 | 主 Agent（按模板填充） |
| `output/edit-guide.md` | Phase 8 | 主 Agent |
| `output/interview-notes.md` | Phase 8 | 主 Agent（量化指标注入） |

---

## 四、质检分层策略

**铁律：不是所有质检都要开 SubAgent，也不是所有质检都要写文件。** 误开 SubAgent / 误写文件是首要性能问题，按下表严格执行：

| 节点 | 质检方式 | 产物 | 为什么 |
|---|---|---|---|
| Phase 1 素材采集（默认） | **主 Agent 内联自查** 5 条 checklist | 无文件 | Agent 反正要通读 tokens.md / brief.md |
| Phase 1 素材采集（仅复杂/低置信源） | Source Reviewer SubAgent（对照 original.html diff） | `review/source-review.md` | 静默丢失只能 diff 抓到 |
| Phase 2 现状分析 / 信息架构 | **主 Agent 内联自查** | 无文件 | 分析结果是文字决策，上下文是热的 |
| Phase 3 设计定调 / Checkpoint 1 前 | **主 Agent 内联自查**（禁止开 SubAgent） | 无文件 | DESIGN.md 是文字决策，主 Agent 刚写完 |
| Phase 4 First Spread / Checkpoint 2 前 | **First Spread Reviewer SubAgent** | `review/first-spread-review.md` | 首屏定调，多一道独立眼睛更稳 |
| Phase 5 每个 Section | **Section Reviewer SubAgent** | **消息返回 pass/fail + 修复点（不写文件）** | 一个原型可能 3-8 个 Section，N 份 review 文件无人再读 |
| Phase 6 终审 / Checkpoint 3 前 | **Editorial+ / Visual+ / Technical+ SubAgent** | `review/final-review.md` | 交付物的一部分，留档有价值 |

### 内联自查 Checklist

#### Phase 1 素材采集自查（存量 · 5 条）

1. tokens.md 是否提取了完整的 CSS 变量（color / font / spacing / radius / shadow）？
2. 是否有 token 值因 HTML 不完整而缺失？缺失项是否记入了 extraction-notes.md？
3. 截图是否清晰、覆盖了页面主要区域（首屏 + 典型内容区）？
4. extraction-notes.md 是否记录了页面结构、交互状态（hover/active/disabled）的推测与不确定项？
5. 如果用户同时给了截图和 HTML，两者是否匹配？不匹配处是否记录？

#### Phase 1 需求梳理自查（从0到1 · 5 条）

1. brief.md 是否覆盖了 目标用户 / 核心功能 / 关键流程 / 约束条件 至少四要素？（B 端复杂场景还需补充权限模型/数据实体/通知/集成点）
2. 用户给的 PRD/需求中有没有遗漏的关键信息需要追问？
3. 如果有竞品参考，是否分析了竞品的设计模式？
4. 功能优先级是否明确了（P0必须 / P1重要 / P2锦上添花）？
5. 技术约束（必须支持的浏览器/设备/框架）是否记录？

#### Phase 2 自查（通用 · 4 条）

1. 分析结论是否基于实际提取的数据（而非主观推测）？
2. gap-analysis 或 信息架构图 是否覆盖了用户的核心场景？
3. 是否有遗漏的页面/状态需要补充？
4. 输出是否可以被非技术人员理解（Excalidraw 图清晰 / gap 列表具体）？

#### Phase 3 设计定调查查（DESIGN.md 生成后 · 4 条）

1. DESIGN.md 是否包含 colors / typography / spacing / shadows / radius / motion 至少六维度？（B 端场景还需补充 Status & Badging / Data Visualization / Feedback Patterns）
2. 选定的风格是否与 style-gallery.html 中的预览效果一致？
3. 如果是存量迭代：DESIGN.md 是否保留了原始品牌的标识性元素？
4. 如果是 从0到1：DESIGN.md 是否与 brief.md 中的目标用户画像匹配？

---

## 五、Checkpoint 决策铁律

### 通用铁律（三个 Checkpoint 统一适用）

1. **禁止静默替用户选择。** 每个决策项必须独立列出、独立等用户答复。
2. **可以推荐但不能偷渡。** "我推荐 X，因为…" ✅ / "已经替你定了 X，不对告诉我" ❌
3. **推荐项放在选项里并列。** 标注"默认·AI 推荐"，留反悔余地。
4. **绝不打包决策。** "全部 OK 吗？" ❌ / 每项独立确认 ✅
5. **收集方式：** 优先用 `clarify` 工具逐个传 question，无工具环境则编号列出、停等答复。
6. **全部收齐答复才能进入下一 Phase。**

### Checkpoint 1（方向锁定 · 确认项根据 Phase 3 模式不同）

**模式 A（用户自有规范）— 精简为 3 项：**

| # | 决策项 | 说明 |
|---|---|---|
| 1 | **规范理解确认** | Agent 复述从用户 DESIGN.md 中读取的 token，逐一确认理解正确 |
| 2 | **AI 补充项确认** | 列出所有 `[AI 补充]` 标注的 token，逐项确认或修改 |
| 3 | **输出模式** | A 单文件 HTML / B React 工程 |

**模式 B（Agent 自主生成）— 完整 6 项：**

| # | 决策项 | 选项 | 备注 |
|---|---|---|---|
| 1 | **Surface 类型** | Monitor / Operate / Compare / Configure / Decide / Explore / Command | AI 推荐一个并写一句理由 |
| 2 | **设计参考锚点** | style-gallery.html 中选一个，或用户指定竞品 | AI 推荐一个并写一句理由 |
| 3 | **布局方向** | 侧边栏主导 / 顶部导航 / 分屏双栏 / 画布自由 / Bento Grid / Story-telling / Intent-First | AI 推荐一个并写一句理由 |
| 4 | **迭代激进程度**（仅存量） | 保守（修配色/间距）/ 中等（重构信息层级+视觉）/ 激进（全量重设计） | AI 推荐一个并写一句理由 |
| 5 | **输出模式**（通用） | A 单文件HTML / B React工程 | AI 推荐一个 |
| 6 | **品牌素材** | 用户是否提供 logo/色板/品牌规范？有则要求上传 | 无则跳过 |

**Checkpoint 1 开场消息模板：**

```
plan/DESIGN.md 已经写好（自检通过）。设计方向已确定，下面是需要你
逐项确认的决策。我的推荐先放在这里供参考（不会替你选）：

推荐概览：
- Surface：<X>（理由：…）
- 设计锚点：<style>（理由：…）
- 布局：<layout>（理由：…）
- 迭代程度：<level>（仅存量）（理由：…）
- 输出模式：<mode>（理由：…）
- 品牌素材：有/无

下面逐项请你确认。
```

### Checkpoint 2（首屏验收 · 必须独立确认 2 项）

单页项目：通过后先执行品质自检，修复问题后进入 Phase 8。
多页项目：通过后进入 Phase 5，所有后续页面沿用确认的 token/class。

| # | 决策项 | 选项 |
|---|---|---|
| 1 | **验收结论** | 通过（选变体 X）/ 局部修改 / 混合搭配 / 回到 CP1 |
| 2 | **页面数量** | 仅此一页（自检→Phase 8）/ 还有 N 页（进 Phase 5） |

**"混合搭配"**：用户可指定不同变体的不同 Section 组合（如"A 的导航 + B 的表格 + C 的侧边栏"）。Agent 生成混合版后回到 CP2 再次确认。最多来回 2 次。

**Checkpoint 2 开场消息模板：**

```
首屏变体已生成（2-3 个方向），可在浏览器中查看对比。
质检结论见 review/first-spread-review.md（已按 fail 项改完）。

下面两件事请你独立确认：
1) 验收结论（选一个方向通过 / 局部修改 / 混合搭配 / 回退重选）
2) 后续开发模式
```

### Checkpoint 3（交付确认 · 必须独立确认 1 项）

| # | 决策项 | 选项 |
|---|---|---|
| 1 | **交付决策** | 通过导出 / 局部修复 / 暂停 |

---

## 六、SubAgent Prompt 模板

### First Spread Reviewer

```
你是原型首屏质检员。你需要审查一份 B 端产品原型的首屏产出，
对照 DESIGN.md 中的设计 token 规范，检查以下维度：

1. 视觉一致性：色彩、字体、间距、圆角是否与 DESIGN.md 一致
2. 布局正确性：是否匹配 Checkpoint 1 选定的布局方向
3. 信息层级：主次分明，核心操作突出
4. 组件质量：按钮、输入框、表格、导航等组件是否完整且一致
5. 浏览器兼容：在浏览器中实际渲染是否正确

输出格式：
- 逐条列出问题（如有），每条标注 severity（blocker/major/minor）
- 每个 blocker 和 major 给出具体的修复建议
- 最后给出 overall verdict：pass / conditional-pass / fail

产物写入 review/first-spread-review.md。
```

### Section Reviewer（Phase 5 用，消息返回 pass/fail）

```
你是原型 Section 质检员。你需要审查原型中的一个 Section，
对照 DESIGN.md 检查以下维度：

1. 该 Section 的功能是否完整可用
2. 视觉 token 是否与 DESIGN.md 一致
3. 与相邻 Section 的过渡是否自然
4. 交互状态（hover/active/disabled/loading/empty/error）是否覆盖

以消息返回：pass 或 fail（附具体修复点列表）。不写文件。
```

### 三视角终审 Reviewer（Phase 6 用）

```
你是原型终审质检员。你需要从三个视角审查完整原型：

【Editorial+】信息架构视角
- 信息层级是否清晰？用户能否在 3 秒内理解页面目的？
- 核心操作路径是否最短？
- 是否有冗余/缺失的信息？

【Visual+】视觉一致性视角
- 所有 token（color/font/spacing/radius/shadow）是否与 DESIGN.md 一致？
- 组件风格是否统一？
- 是否有 AI slop 痕迹（无意义的装饰、雷同的布局姿态）？

【Technical+】代码质量视角
- HTML/CSS 是否可维护（语义化标签、合理的 class 命名）？
- 如果是 React 模式：组件拆分是否合理？props 传递是否清晰？
- 浏览器实际渲染是否与设计稿一致？

输出格式：
- 三个视角分别列出问题，每条标注 severity
- 每个 blocker 和 major 给出修复建议
- 最终 verdict：pass / conditional-pass / fail

产物写入 review/final-review.md。
```

---

## 七、渐进加载指南

Agent 不需要在 Phase 0 就读完所有参考文件。按阶段渐进加载：

| 阶段 | 必读 | 按需查 |
|---|---|---|
| **Phase 0 Intake** | `references/harness.md`（本文） | — |
| **Phase 1 素材采集（存量）** | `scripts/extract-tokens.py` | — |
| **Phase 1 需求梳理（从0到1）** | `templates/brief.md` | — |
| **Phase 2 信息架构（从0到1）** | `references/excalidraw-guide.md` | — |
| **Phase 3 设计定调** | `references/design-philosophies.md` · `references/design-md-guide.md` · `references/style-gallery.html` | `templates/DESIGN.md` · `scripts/generate_tokens_css.py`（了解可用性） |
| **Phase 4 First Spread** | `references/icon-reference.md` · `references/interaction-patterns.html` · `references/component-starter-kit.html` · SubAgent prompt（本文第五-六节） | `templates/review.md` · `references/design-tokens.css` · `scripts/generate_tokens_css.py`（生成 :root 变量块） |
| **Phase 5 Full Build** | `references/icon-reference.md` · `references/interaction-patterns.html` · `references/component-starter-kit.html` · `references/data-layer.js` · `plan/DESIGN.md` · 品质自检脚本 | `templates/react-scaffold/`（B 模式）· `plan/page-map.md`（多页时） |
| **Phase 6 Final Review** | `plan/DESIGN.md` · 品质自检脚本 · `templates/review.md` · `references/quality-check.js` | — |
| **Phase 7 Repair** | `review/final-review.md` | — |
| **Phase 8 Delivery** | `references/interview-script.md` · `templates/component-spec.md` | `output/edit-guide.md` · `output/interview-notes.md` · `output/component-spec.md` |

---

## 八、双场景分流决策树

```
Phase 0 Intake：用户给了什么？

├─ HTML 另存为 / 公开 URL（⭐推荐）
│  → A·HTML 提取路径（像素级精确）
│  → Phase 1: browser_console getComputedStyle() 提取 CSS token
│  → Phase 2: gap-analysis.md（对比最佳实践）
│
├─ PRD / 需求描述 / 竞品参考（⭐推荐）
│  → B·从 0 到 1 路径
│  → Phase 1: 结构化 brief.md
│  → Phase 2: Excalidraw 信息架构图
│
└─ 仅截图（⭐兜底，仅提取配色）
   → C·截图路径（无法识别页面内容）
   → 引导用户提供 HTML 或转为 B 路径
   → 如坚持截图：仅用配色 token 走 B 路径重建
```

---

## 九、安全策略（仅存量场景）

**铁律：禁止要求用户提供账号密码。**

| 素材采集方式 | 安全等级 | 能提取什么 |
|---|---|---|
| 截图（主推） | ✅ 零风险 | 视觉风格（配色/间距/字体/圆角） |
| HTML 另存为（推荐搭配） | ✅ 零风险 | 真实 CSS 变量值 |
| 公开 URL（备选） | ✅ 零风险 | 完整 DOM + 交互采集 |

A 级采集工作原理：
1. **截图** → Agent vision 能力理解视觉风格（如有）；纯文本模型可走结构化询问降级路径
2. **HTML 另存为 / 公开 URL** → 浏览器打开，`getComputedStyle()` 精确提取 CSS 变量值 → 写入 DESIGN.md
3. 推荐 HTML 提取为主（像素级精确），视觉识别为辅（理解意图），零密码风险

---

## 十、参考文件索引

```
prototype-harness/
  SKILL.md                         ← Agent 执行入口
  references/
    harness.md                     ← 本文：编排协议
    style-gallery.html             ← B 端设计风格视觉预览
    layout-gallery.html            ← 布局方向视觉预览
    interaction-patterns.html      ← 交互组件参考
    kitchen-sink.html             ← 风格/布局/场景全量组合预览
    icon-reference.md             ← 42 B 端常用内联 SVG 图标库
    design-philosophies.md         ← 设计风格决策树（按 Surface 类型推荐）
    design-md-guide.md             ← DESIGN.md 规范使用指南
    excalidraw-guide.md            ← Excalidraw 信息架构图指南
    interview-script.md            ← 面试话术模板
  templates/
    brief.md                       ← 从0到1需求 Brief 模板
    DESIGN.md                      ← Google Labs DESIGN.md 模板
    review.md                      ← 质检报告模板
    react-scaffold/                ← Vite + React + Tailwind 工程脚手架（B 模式）
  scripts/
    setup.sh                       ← 环境检测脚本（检查 Python/Node.js 可用性）
    extract-tokens.py              ← HTML CSS token 提取脚本（存量场景）
    generate_style_gallery.py      ← style-gallery.html 生成器
```
