# 质检报告模板

> 用于 First Spread Reviewer（Phase 4）和三视角终审 Reviewer（Phase 6）的产出格式。

---

## First Spread Review（Phase 4）

### 审查信息

- 审查时间：<timestamp>
- 审查范围：首屏变体 <1/2/3>
- DESIGN.md 版本：<path>

### 检查清单

#### 1. 视觉一致性

| Token | 设计要求 | 实际渲染 | 结论 | 备注 |
|---|---|---|---|---|
| primary | `<color>` | | ✅ / ⚠️ / ❌ | |
| accent | `<color>` | | | |
| font-heading | `<family>` | | | |
| font-body | `<family>` | | | |
| spacing-card | `<value>` | | | |
| radius-default | `<value>` | | | |

#### 2. 布局正确性

| 检查项 | 结论 | 备注 |
|---|---|---|
| 导航位置与 Checkpoint 1 选定一致 | ✅ / ❌ | |
| 首屏信息层级清晰（主操作可 3 秒定位） | ✅ / ❌ | |
| 内容区宽度合理（不过宽不过窄） | ✅ / ❌ | |

#### 3. 组件质量

| 组件 | 状态覆盖 | 结论 |
|---|---|---|
| Button | default / hover / active / disabled / loading | |
| Input | default / focus / error / disabled | |
| Table | header / row-hover / empty | |
| Navigation | default / active / collapsed | |

#### 4. 状态覆盖

| 状态类型 | 是否覆盖 | 结论 |
|----------|---------|------|
| Loading 态 | 数据加载中有骨架/占位 | ✅ / ❌ |
| Empty 态 | 无数据时有引导文案+操作 | ✅ / ❌ |
| Error 态 | 加载失败有错误提示+重试 | ✅ / ❌ |
| 权限受限态 | 无权限时有明确说明 | ✅ / ❌ |
| 极限数据态 | 0条/1条/1000条时的表现 | ✅ / ❌ |

#### 5. 浏览器验证

- CSS token 合规审计：<通过 / 有问题>（定量，优先）
- 交互行为：<通过 / 有问题>

### 问题列表

| # | Severity | 位置 | 问题描述 | 修复建议 |
|---|---|---|---|---|
| 1 | blocker | | | |
| 2 | major | | | |
| 3 | minor | | | |

### Overall Verdict

- [ ] pass — 全部通过，可进入 Checkpoint 2
- [ ] conditional-pass — 有 minor 问题，修复后可进入
- [ ] fail — 有 blocker 或 major 问题，需修完后重新审查

---

## Final Review（Phase 6）

### 审查信息

- 审查时间：<timestamp>
- 审查范围：完整原型（共 <N> 个 Section）
- DESIGN.md 版本：<path>

### Editorial+（信息架构视角）

| # | Severity | 问题描述 | 修复建议 |
|---|---|---|---|
| | | | |

**数据密度评估**（B 端专项）：

| 检查项 | 结论 |
|--------|------|
| 信息密度与 Surface 类型匹配（Monitor 应高密度，Operate 应聚焦） | ✅ / ❌ |
| 一屏内可见核心操作，无需滚动 | ✅ / ❌ |
| 表格列数合理（通常 5-8 列，超过需横向滚动或列隐藏） | ✅ / ❌ |

### Visual+（视觉一致性视角）

| # | Severity | 问题描述 | 修复建议 |
|---|---|---|---|
| | | | |

### Technical+（代码质量视角）

| # | Severity | 问题描述 | 修复建议 |
|---|---|---|---|
| | | | |

**表单交互审计**：

| 检查项 | 结论 |
|--------|------|
| 校验时机合理（失焦即时校验 + 提交全量校验） | ✅ / ❌ |
| 错误信息位置贴近对应字段 | ✅ / ❌ |
| Tab 键遍历顺序符合视觉布局 | ✅ / ❌ |
| 提交按钮有 loading 态 + 防重复提交 | ✅ / ❌ |

**无障碍审计**：

| 检查项 | 结论 |
|--------|------|
| 所有文本-背景组合对比度 ≥ WCAG AA（4.5:1） | ✅ / ❌ |
| 可交互元素有可见 focus ring（`:focus-visible`） | ✅ / ❌ |
| 表单输入有关联 `<label>` | ✅ / ❌ |
| 图标按钮有 `aria-label` | ✅ / ❌ |

### Overall Verdict

- [ ] pass — 可交付
- [ ] conditional-pass — 修复 minor 后可交付
- [ ] fail — 需修完后重新审查
