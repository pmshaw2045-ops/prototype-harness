# Changelog

## [2.5.0] — 2026-07-31

### Added
- 设计资产全面扩充：风格 15→16（找回 Financial Dashboard + Notion Hybrid）、交互 27→40（+13：内联编辑/日期选择/右键菜单/折叠面板/树形/时间线/面包屑/骨架变体/富文本/无限滚动/快捷键/通知中心）、图标 42→67（+25 IconPark）
- Chinese Enterprise 中式企业风格（政务系统/国企OA：藏蓝主色 + 红色强调 + 方正字体）
- `references/icon-library-expansion.md`：图标库扩充策略（IconPark 混合集成指南）
- `references/interaction-audit-methodology.md`：交互模式缺口审计方法论

### Fixed
- style-gallery 生成器回归：重跑时丢失 Financial Dashboard + Notion Hybrid，已从 git 历史找回并补回生成器（现 16 风格完整）
- SKILL.md 版本号与真实资产数字同步（16 风格 / 40 交互 / 67 图标）

## [2.4.0] — 2026-07-31

### Added
- P0 — `scripts/generate_tokens_css.py`：DESIGN.md → design-tokens.css 自动生成器（零依赖，纯 Python stdlib）
- P0 — `references/quality-check.js`：13 项自动化品质审计脚本（浏览器 console 运行，输出结构化 JSON）
- P1 — `references/component-starter-kit.html`：15 个可复用 B 端组件代码片段（表格/搜索/按钮组/抽屉/弹窗/分页/空状态/骨架屏/Toast/Badge/侧边栏/顶部栏/表单/标签页/下拉菜单）
- P2 — `references/data-layer.js`：标准化 localStorage ORM（defineModel/seed/query/create/update/remove/removeBatch，内存降级）
- P2 — `references/theme-switcher.js`：运行时主题热切换（Ctrl+Shift+T 开发模式，?theme=1 URL 参数）
- P3 — `templates/component-spec.md`：工程交接组件规格文档模板（设计 token 速查 + 组件状态/数据契约/交互/无障碍）
- CSS 变量命名标准化规范（`--c-primary` / `--sp-md` / `--r-sm` / `--sh-lg` / `--motion-interactive` 等）
- `references/design-tokens.css`：标准 CSS token 参考文件（由 generate_tokens_css.py 从模板生成）

### Changed
- `references/interview-script.md`：从「主观描述」升级为「数据 + 决策理由」五段量化话术模板
- SKILL.md Phase 4：新增 generate_tokens_css.py + component-starter-kit.html 引用
- SKILL.md Phase 5：新增 data-layer.js 数据层引用
- SKILL.md Phase 6：新增 quality-check.js 自动化审计
- SKILL.md Phase 8：新增 component-spec.md 生成 + 面试话术量化指标注入
- SKILL.md 设计资产表：新增 6 项新资产
- SKILL.md 版本号：2.1.0 → 2.4.0

## [2.3.0] — 2026-07-28

### Added
- 品质标准从 5 条扩至 5 维度 19 条规则（A.设计一致性 / B.操作边界兜底 / C.输入约束 / D.反馈闭环 / E.组件状态完整）
- 浏览器自检审计脚本（Agent 原型生成后自动跑）
- Phase 1 信息完备度判断矩阵（AI 推断 vs 用户确认的策略分流）
- Phase 1 结构化提问模板（信息不足时一次性收集）
- Phase 1→2 推断确认门（AI 有推断时停等用户确认）
- CP2 新增"混合搭配"选项（不同变体 Section 组合）
- templates/brief.md 新增 B 端补充段（权限模型/数据实体/通知/集成点）
- templates/DESIGN.md 新增 3 个 B 端专用段（Status & Badging / Data Visualization / Feedback Patterns）
- templates/review.md 新增状态覆盖审计、数据密度评估、表单交互审计、无障碍审计
- CHANGELOG.md, CODE_OF_CONDUCT.md, .gitignore, .github/ 社区模板
- examples/product-manager.html（服装商品管理系统完整原型）
- references/icon-reference.md（42 Phosphor 风格 B 端 SVG 图标库）
- references/kitchen-sink.html（风格/布局/场景全量组合预览页）
- style-gallery.html 从 13 种扩至 15 种（+Financial Dashboard +Notion Hybrid）
- Phase 5-8 完整实现：三视角终审 → 最小切片修复 → CP3 交付确认 → 面试话术交付
- Phase 5 多页面支持：1-2页→单HTML、3-5页→hash路由(#list/#detail)、6+→React工程
- Phase 3 用户自有规范支持：templates/DESIGN.md `_source`/`_raw_input` 双字段检测
- kitchen-sink.html 客户成功场景多页 demo（总览/客户列表/客户详情 tab 切换）
- setup.sh 版本号+数量更新（15种 + kitchen-sink + icon-reference）

### Changed
- SKILL.md 品质标准段从 5 条短文重写为 5 维 19 条规则表 + 自检脚本
- harness.md §二新增信息完备度判断矩阵
- harness.md CP2 表新增"混合搭配"选项
- harness.md 布局选项从 4 种扩至 7 种（对齐 layout-gallery.html）
- harness.md 安全策略更新：HTML 提取为主、视觉识别为辅
- harness.md "截图对比"→"CSS token 合规审计"
- references/design-philosophies.md 从 huashu-design 40 种索引重写为自有 13 种决策树
- design-md-guide.md 去 Hermes 品牌前缀
- templates/review.md "截图对比"→"CSS token 合规审计"
- README 全面更新：数据修正（13/7/27）、纯文本说明、FAQ 段、视觉证明段
- style-gallery.html 去 ui-ux-pro-max 品牌引用
- 全局 14 处硬编码计数改为"描述+指向"，新增风格只需改 3 个文件
- harness.md 节号修正（重复"三、"+ CP1 5→6项 + 开场模板补品牌素材行）
- interview-script.md 去"后续迭代"标注
- CONTRIBUTING.md §三→§四 更新
- SKILL.md 加载指南 Phase 0 重复行合并
- README 工作流去"MVP 范围外"标注，Phase 0-8 完整覆盖

### Fixed
- harness.md 残留 huashu-design 引用（10 处）和幽灵文件引用全部清除
- harness.md Checkpoint 1 编号重复（#4 出现两次）
- harness.md setup.sh 描述"一键安装外部依赖"→"环境检测脚本"
- harness.md 参考文件索引缺 react-scaffold/ 和 generate_style_gallery.py
- 全局"截图对比"表述统一替换为"CSS token 合规审计"
- 全局清除 .DS_Store 文件

### Removed
- 所有 huashu-design 外部 Skill 依赖（v2 完全自给自足）
- 所有 screenshot-to-code 外部依赖

## [2.0.0] — 2026-07-20

### Added
- 3 个 visual gallery HTML 文件（style/layout/interaction-patterns）
- React/Vite 脚手架（templates/react-scaffold/）
- scripts/extract-tokens.py 和 generate_style_gallery.py
- design-philosophies.md 决策树
- 纯文本模型支持（browser_console getComputedStyle 替代 vision）

### Changed
- 从依赖外部 Skill → 完全自给自足
- Phase 3 设计定调从"huashu-design 三套逻辑顾问"→"style-gallery.html + 决策树"

## [1.0.0] — 2026-07-15 (internal)

### Added
- Phase/Checkpoint 编排框架
- 双场景分流（存量迭代 / 从0到1）
- 质检分层策略
- SubAgent Prompt 模板
- 文件落盘约定
