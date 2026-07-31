# 面试话术模板生成规则

> 用于 Phase 8 Delivery。每个原型交付时自动附带面试话术。
> 面试官想看的不是「完美的页面」，而是你做决策的逻辑——Checkpoint 体系天然产出这些素材。
> v2.4.0：增加量化指标注入——quality-check.js 审计结果自动嵌入话术。

---

## 生成规则

从原型生成过程中积累的文件中提取决策素材，结合 quality-check.js 审计结果注入量化数据：

| 话术段落 | 素材来源 | 内容 | 量化指标 |
|---|---|---|---|
| **1. 问题陈述** | `plan/brief.md` 或 `plan/gap-analysis.md` | 一句话描述核心问题 + 目标用户 + 解决思路 | 品质审计 verdict + 总检查项数 |
| **2. 设计决策** | Checkpoint 1 + `plan/DESIGN.md` | 展示你理解不同 Surface 类型，解释选择理由 | CSS token 合规率 + token 覆盖域数 |
| **3. 关键交互** | Phase 4 首屏 + Checkpoint 2 | 指出 1-2 个精心设计的交互细节 | 交互元素 handler 覆盖率 + 状态覆盖数 |
| **4. 品质保障** | `review/final-review.md` + quality-check.js 输出 | 客观数据证明原型质量 | 全量审计 metrics（合规率/ARIA/emoji/对比度） |
| **5. 如果多 2 周** | `review/final-review.md` 的 warn/fail 项 | 诚实展示已知不足 + 改进思路 | warn/fail 项作为改进优先级依据 |

---

## 模板

### 1. 问题陈述（30 秒）

```
这个 Demo 解决的是 <目标用户> 在 <场景> 中的 <核心痛点>。
当前他们 <现有方式的缺陷>，而通过 <核心功能>，
我们可以让 <用户> 在 <时间> 内完成 <任务>。

品质基线：原型通过了 {total_checks} 项自动化品质审计，
verdict: {verdict}（pass {passed}/warn {warned}/fail {failed}）。
```

### 2. 设计决策（60 秒）

```
我选择了 <Surface 类型> 作为这个产品的 surface，因为 <理由>。
在视觉风格上，我采用了 <设计风格>，
这套风格的核心特点是 <特点>。

设计 token 体系覆盖了 {domain_count} 个维度、{token_count} 个 CSS 变量，
CSS token 合规率 {css_token_compliance}——所有颜色和间距值都可追溯到 DESIGN.md。

具体 token 决策：
- 主色调 <color> — <意图>
- 字体系统 <font> — <意图>
- 间距规则 <spacing> — <意图>
```

### 3. 关键交互（60 秒）

```
这个原型中我最想 highlight 的交互点是 <交互点>。
用户需要 <用户目标>，我设计了 <交互方式> 来支持。

全原型 {interactive_count} 个交互元素，
{interactive_handler_rate} 有可感知响应（品质规则 D1），
CSS 覆盖了 {states_covered}/4 种交互状态（品质规则 E1）。

这里有 <N> 个状态需要处理：
- <状态1> → <处理方式>
- <状态2> → <处理方式>
这个设计的 trade-off 是 <trade-off>，我选择 <方案> 因为 <理由>。
```

### 4. 品质保障（30 秒）

```
这个原型的品质通过客观数据验证，不是「我觉得好」：

| 指标 | 结果 |
|------|------|
| CSS token 合规 | {css_token_compliance} |
| ARIA 覆盖率 | {aria_coverage} |
| Emoji 检测 | {emoji_count} 个非专业图标 |
| 交互元素 handler 率 | {interactive_handler_rate} |
| 语义标签占比 | {semantic_ratio} |
| 触控目标达标 | {buttons_below_min_size} 个不达标按钮 |
| 破坏性操作有二次确认 | {destructive_with_confirm} |

审计工具：prototype-harness/references/quality-check.js（13 项自动检查，
浏览器 console 一键运行）。
```

### 5. 如果多 2 周（30 秒）

```
如果给我更多时间，我会优先改进 quality-check.js 报告的 {warned} 个 warn 项，
特别是：
1. <warn 项 1> — <改进方案>
2. <warn 项 2> — <改进方案>

在视觉层面，我想打磨 <方面>——当前的 <选择> 在 <场景> 下可以更好。
另外，如果产品进入实际开发，我会把原型输出为 component-spec.md，
让开发团队直接拿到组件 states/props/数据契约的完整规格。

如果再深一层，我还会探索 <方向>，因为 <产品思维理由>。
```

---

## 量化指标占位符说明

以下占位符由 Agent 在 Phase 8 从 `review/final-review.md` 中的 quality-check.js 输出自动填充：

| 占位符 | 来源 | 说明 |
|--------|------|------|
| `{verdict}` | quality-check.verdict | pass / conditional-pass / fail |
| `{total_checks}` | quality-check.summary.total_checks | 总检查项数 |
| `{passed}` | quality-check.summary.passed | 通过数 |
| `{warned}` | quality-check.summary.warned | 警告数 |
| `{failed}` | quality-check.summary.failed | 失败数 |
| `{css_token_compliance}` | quality-check.metrics.css_token_inline_compliance | CSS token 合规率 |
| `{token_count}` | generate_tokens_css.py 输出统计 | CSS 变量总数 |
| `{domain_count}` | generate_tokens_css.py 输出统计 | 覆盖域数 |
| `{semantic_ratio}` | quality-check.metrics.semantic_ratio | 语义标签占比 |
| `{interactive_handler_rate}` | quality-check.metrics.interactive_handler_rate | 交互 handler 覆盖率 |
| `{states_covered}` | quality-check.metrics.states_covered | 状态覆盖数 |
| `{emoji_count}` | quality-check.metrics.emoji_count | emoji 数量 |
| `{buttons_below_min_size}` | quality-check.metrics.buttons_below_min_size | 不达标按钮数 |
| `{destructive_with_confirm}` | quality-check.metrics.destructive_with_confirm | 破坏性操作确认率 |

---

## 使用说明

- 以上模板是参考框架，实际生成时根据项目具体情况填充
- 量化指标**必须真实**——不准编造数字。如果 quality-check.js 因原型性质不适用某项，标注「不适用」而非跳过
- 话术要真诚、具体——不要写「我觉得设计得很好」，要写「数据证明 X，设计理由 Y，如果重来会试 Z」
- 每个 Demo 的话术应该不同——不同的 Surface 类型有不同的设计理由、不同的交互有不同的 trade-off
- **优先引用量化数据**：能说「CSS token 合规率 100%」就不说「设计一致性很好」
