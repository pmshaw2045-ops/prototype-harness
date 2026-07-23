# DESIGN.md 规范使用指南

> design-md skill 用于生成和校验 Google Labs DESIGN.md 设计 token 规范文件。
> Phase 3（设计定调）使用此 Skill 产出 DESIGN.md。

---

## 概述

DESIGN.md 是 Google Labs 推出的开放标准（Apache 2.0），用于描述设计系统给 AI Agent。
一个 DESIGN.md 文件包含两部分：

1. **YAML front matter** — 机器可读的设计 token（colors / typography / spacing / shadows / radius）
2. **Markdown body** — 人类可读的设计理念和使用规则

---

## 在 prototype-harness 中的使用

### Phase 3 — 生成 DESIGN.md

1. 加载 `design-md` skill
2. 传入上下文：
   - 存量迭代：`source/tokens.md`（提取的 CSS token） + `source/extraction-notes.md`
   - 从 0 到 1：`plan/brief.md`（需求 Brief）
   - 从 design-philosophies.md 决策树 + style-gallery.html 推荐的设计方向
3. 产出 `plan/DESIGN.md`，参考 `templates/DESIGN.md` 的格式
4. 内容要求：
   - colors：至少 primary / accent / background / surface / text-primary / text-secondary / border
   - typography：至少 3 个字号层级（heading / body / caption）
   - spacing：基于 4px 网格体系，含使用规则（同层级 sm/md，跨层级 lg/xl，卡片内 md，卡片间 lg）
   - shadows：至少 sm / md / lg 三级
   - radius：至少 sm / md / lg 三级
   - motion：interactive (150ms) + appear (200ms)，贝塞尔曲线，禁止 linear 瞬间跳变

### 校验 DESIGN.md

design-md skill 可以校验 DESIGN.md 格式是否符合规范：
- YAML token 格式是否正确
- 必备 token 是否缺失
- 引用语法 `{path.to.token}` 是否有效

---

## 跨 Agent 兼容

Hermes 内置 design-md skill。其他 Agent 环境可通过以下方式使用：
- Google Labs 官方 CLI：`npx @google/design.md`
- 直接编写：DESIGN.md 本质是 Markdown + YAML，任何文本编辑器可编辑
- Stitch 导入：可将 DESIGN.md 导入 stitch.withgoogle.com 进行可视化编辑

---

## 参考

- 官方仓库：https://github.com/google-labs-code/design.md
- 模板文件：`templates/DESIGN.md`
- 视频介绍：https://www.youtube.com/watch?v=W1gWIQp9k1Y
