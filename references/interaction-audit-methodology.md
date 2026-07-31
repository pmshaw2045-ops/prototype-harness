# 交互模式缺口审计方法论

> 来源：v2.5 设计资产深度审查 session（2026-07-31）
> 适用范围：周期性审查 interaction-patterns.html 的覆盖完整度

---

## 审计流程

### Step 1: 分类统计

将现有交互模式按层级分类：

```
基础层: Modal/Drawer/Toast/Tooltip/Dropdown/Table/Form/Loading/Empty/Badge/
         Steps/Toggle/Pagination/Progress/Hover
AI层:   Chat UI/Streaming Text/Prompt Bar/Inline AI/AI Card/
         Command Palette/Ambient Copilot/Intent-Based/Generative Form
进阶层: Multi-select/Drag&Drop/Accessibility
```

### Step 2: 缺口对标

对照 B 端产品 100% 出现率的高频交互清单，逐项检查：

| 交互模式 | B端出现率 | 检查项 |
|----------|-----------|--------|
| Inline Edit | 100% | 表格单元格原地编辑 |
| Date/Time Picker | 95% | 日期时间选择器 |
| Context Menu | 85% | 右键菜单 |
| Breadcrumb | 80% | 面包屑导航 |
| Accordion/Collapse | 75% | 折叠面板 |
| Tree View | 70% | 树形结构 |
| Timeline | 65% | 时间线 |
| Cascade Selector | 60% | 级联选择器 |
| Splitter/Resize | 55% | 可拖拽分隔线 |
| Kanban Board | 50% | 看板拖拽 |

### Step 3: 优先级排序

按「出现率 × 实现复杂度」排序：

- P0（立刻做）：出现率 > 80%，低复杂度 — Inline Edit / Date Picker / Context Menu / Breadcrumb
- P1（近期做）：出现率 60-80%，中等复杂度 — Accordion / Tree / Timeline / Cascade
- P2（远期做）：出现率 < 60% 或高复杂度 — Kanban / Rich Text Editor / Infinite Scroll

---

## 审计结果模板

```markdown
## 交互模式审计报告

**日期**: YYYY-MM-DD
**当前总数**: N 类
**新增**: M 类
**覆盖率**: 目标场景 X%

### 新增交互

| ID | 交互名 | B端出现率 | Section | 变体 |
|----|--------|----------|---------|------|
| 1 | Inline Edit | 100% | table-inline | 文本编辑 / 数字编辑 / 下拉选择 |

### 仍缺失（下一轮优先级）

| 交互名 | 优先级 | 理由 |
|--------|--------|------|
| Kanban Board | P2 | 高复杂度，需拖拽+状态管理 |
```

---

## 编辑 interaction-patterns.html 的注意事项

1. **不走生成器**：interaction-patterns.html 是手写的 JS `document.write()` 渲染文件，不像 style-gallery.html 需要 Python 生成器。**可以直接编辑。**
2. **TOC 同步**：新增 section 后，必须在文件末尾的 `document.write()` TOC 生成数组中追加对应的 `id` + `name` 映射。
3. **图标引用**：新增 section 中引用 `I.xxx` 必须先确保 `xxx` 在文件开头的 `var I={}` 对象中定义。
4. **JS 语法验证**：改后用 `node --check` 验证。交互文件是纯 JS 拼接的 HTML，语法错误会导致整个页面白屏。
5. **文件大小**：当前 61KB / 308 行。每次新增交互增加约 1-3KB。

---

## 配套资产关系

interaction-patterns.html 与以下文件联动：

- `component-starter-kit.html`：交互模式的**代码实现版本**（可直接复制粘贴）。新增交互后应同步更新对应组件。
- `quality-check.js`：部分审计规则依赖交互模式的存在（如 D1 交互 handler 检测）。新增交互不直接影响审计脚本。
- `kitchen-sink.html`：场景组合展示。新增交互不需要修改 kitchen-sink（它展示的是完整场景而非组件级）。
