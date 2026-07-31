# 组件规格文档 (Component Spec)

> 原型: {prototype_name}
> DESIGN.md: plan/DESIGN.md
> 品质审计: quality-check.js verdict: {verdict}
> 生成: Phase 8 Delivery · prototype-harness v2.4.0
>
> **给开发团队的说明**：这是一份组件设计规格——不是实现代码，而是设计契约。
> 它定义了每个组件的视觉 token、交互状态、数据字段和约束规则。
> 开发团队可据此实现，无需反复确认设计意图。

---

## 设计 Token 速查

以下 token 来自 `design-tokens.css`（由 `generate_tokens_css.py` 从 `plan/DESIGN.md` 生成）。前端开发可**直接复制为 CSS 变量**使用。

| Token | 值 | 用途 |
|-------|-----|------|
| --c-primary | {c-primary} | 主操作按钮、导航选中态、品牌标识 |
| --c-bg | {c-bg} | 页面背景 |
| --c-surface | {c-surface} | 卡片/面板/表格背景 |
| --c-t1 | {c-t1} | 主要文本 |
| --c-t2 | {c-t2} | 次要文本/标签 |
| --c-t3 | {c-t3} | 辅助文本/占位符 |
| --c-bd | {c-bd} | 默认边框 |
| --c-success | {c-success} | 成功/已上架 |
| --c-warn | {c-warn} | 警告/待处理 |
| --c-err | {c-err} | 错误/已驳回 |
| --fs-xs | {fs-xs} | 表头、标签、Badge |
| --fs-sm | {fs-sm} | 正文、表单、表格内容 |
| --fs-b | {fs-b} | 默认正文 |
| --sp-sm | {sp-sm} | 紧凑间距（表格内、标签间） |
| --sp-md | {sp-md} | 标准间距（卡片内、表单项间） |
| --sp-lg | {sp-lg} | 区块间距（Section 间、页面边距） |
| --r-sm | {r-sm} | 小圆角（标签、Badge、输入框） |
| --r-md | {r-md} | 标准圆角（按钮、卡片） |
| --sh-sm | {sh-sm} | 浅阴影（卡片默认） |
| --sh-md | {sh-md} | 中等阴影（悬停、下拉菜单） |
| --motion-interactive | {motion-interactive} | 交互过渡（按钮/输入框/链接） |

> 完整 token 清单见 `output/design-tokens.css`

---

## 组件清单

<!-- 
  Agent 指令：以下由 Agent 在 Phase 8 根据实际原型填充。
  每个组件至少包含：位置、状态、数据契约、交互行为、无障碍。
  组件列表从 component-starter-kit.html 匹配对应模板，提取实际使用时的状态和字段。
-->

### 1. {数据表格 (DataTable)}

- **位置**: {列表页主内容区}
- **状态**: default / row-hover / row-selected / loading / empty / error
- **数据契约**:
  | 字段 | 类型 | 必填 | 说明 |
  |------|------|------|------|
  | {field_1} | {type} | {✓/} | {说明} |
  | {field_2} | {type} | {✓/} | {说明} |
- **排序**: 支持 {N} 列排序（点击表头切换 升序→降序→取消）
- **选中**: 全选 checkbox + 单行选中，选中后启用批量操作
- **行操作**: {编辑/复制/删除}，删除需二次确认
- **无障碍**: 表头 `<th scope="col">`，操作按钮 `aria-label`

### 2. {搜索栏 + 筛选器 (Toolbar)}

- **位置**: {表格上方}
- **搜索**: 全文搜索 {搜索字段}，防抖 {300}ms 后触发
- **筛选器**: {N} 个下拉筛选器，字段: {filter_1, filter_2, ...}
- **操作按钮**: {新增/导出/批量删除}
- **数据联动**: 搜索/筛选任一变化 → 表格重新查询 + 分页重置到第 1 页

### 3. {右侧抽屉表单 (DrawerForm)}

- **位置**: 从右侧滑入，宽度 {640}px
- **状态**: open / closing / dirty / submitting / error
- **表单字段**: {N} 个字段（含 {M} 个必填）
- **交互**:
  - 打开动画: `transition: transform var(--motion-appear)`
  - 未保存关闭拦截: ESC / 遮罩点击 → 检查 dirty flag → confirm 提示
  - 提交按钮: "保存" → "保存中..." + disabled → Toast 结果
- **校验**: 必填字段红色星号标记，提交前全量校验，逐字段实时错误提示

### 4. {确认弹窗 (Modal)}

- **位置**: 页面居中，半透明遮罩
- **状态**: open / closing
- **触发场景**: {删除操作 / 批量操作 / 清空数据}
- **交互**:
  - ESC / 点击遮罩 → 关闭（等同于"取消"）
  - 确认按钮: 执行回调 + 自动关闭
  - 取消按钮: 无副作用关闭
- **文案**: 标题 + 描述 + 确认/取消按钮，确认按钮为 danger 样式

### 5. {分页器 (Pagination)}

- **位置**: {表格下方}
- **功能**: 上一页/页码/下一页/首页/末页 + 总条数
- **状态**: 第 1 页时上一页 disabled，最后一页时下一页 disabled
- **数据联动**: 翻页 → 表格重新查询（保持搜索/筛选条件）

### 6. {Toast 通知 (Toast)}

- **位置**: 右上角固定定位，z-index: 9999
- **类型**: success / warning / error / info（4 种语义色）
- **持续时间**: 3 秒自动消失，可手动点击关闭
- **动画**: 右侧滑入 + 渐显，淡出消失

### 7. {状态 Badge (StatusBadge)}

- **使用位置**: {表格状态列 / 详情页头部 / 卡片标签}
- **语义映射**:
  | 业务状态 | Badge 样式 |
  |----------|-----------|
  | {状态_1} | 绿色背景 `#ecfdf5` + 绿色文字 `#059669` |
  | {状态_2} | 黄色背景 `#fefce8` + 黄色文字 `#d97706` |
  | {状态_3} | 红色背景 `#fef2f2` + 红色文字 `#dc2626` |
  | {状态_4} | 灰色背景 `#f3f4f6` + 灰色文字 `#6b7280` |

---

## 品质审计结果

以下数据来自 prototype-harness 品质自动审计脚本 (`quality-check.js`)：

| 指标 | 结果 |
|------|------|
| 总检查项 | {total_checks} |
| 通过 | {passed} |
| 警告 | {warned} |
| 失败 | {failed} |
| CSS token 合规率 | {css_token_compliance} |
| 交互元素 handler 覆盖率 | {interactive_handler_rate} |
| CSS 状态覆盖 | {states_covered}/4 |
| Emoji 检测 | {emoji_count} 个 |
| 语义标签占比 | {semantic_ratio} |

---

## 数据模型

以下从 `data-layer.js` 的 `defineModel` 调用中提取：

```javascript
// 模型: {model_name}
DataLayer.defineModel('{model_name}', {
  fields: [{field_list}],
  defaults: { {defaults} },
  validators: { {validators} }
});

// 种子数据规则（Agent 自动生成 12-20 条真实感数据）
DataLayer.seed('{model_name}', [...]);
```

| 字段 | 类型 | 默认值 | 校验规则 | 说明 |
|------|------|--------|----------|------|
| {field_1} | {type} | {default} | {rule} | {说明} |
| {field_2} | {type} | {default} | {rule} | {说明} |

---

## 开发建议

1. **CSS 变量**: 直接复制 `output/design-tokens.css` 到项目中，前端开发使用相同的变量名体系
2. **组件实现**: 参考 `references/component-starter-kit.html` 中对应的组件模板——包含完整的 HTML/CSS/JS 实现
3. **数据层**: 先用 `data-layer.js` 做原型验证，正式开发时替换为后端 API + 状态管理
4. **品质基线**: 以上 quality-check.js 指标可作为开发完成后的最低验收标准
