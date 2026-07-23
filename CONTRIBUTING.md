# 贡献指南

感谢你对 prototype-harness 的关注！无论是提 Issue、改 Bug、补文档还是加功能，都非常欢迎。

## 如何贡献

### 提 Issue

- **Bug 报告**：描述你做了什么、期望什么、实际发生了什么。附上 Agent 环境（Claude Code / Cursor / Hermes 等）+ 模型版本
- **功能建议**：描述你的使用场景 + 期望的能力，附上为什么这个能力对 B 端原型生成有价值
- **设计哲学讨论**：prototype-harness 的核心价值是「编排协议」和「反 AI Slop」——关于这两点的改进建议尤其欢迎

### 提交 PR

1. Fork 本仓库
2. 创建特性分支：`git checkout -b feat/your-feature`
3. 修改代码
4. 确保你的改动符合项目的设计哲学（见下方）
5. 提交 PR 到 `main` 分支，写清楚改了什么、为什么

### 项目设计哲学（贡献前必读）

prototype-harness 是一个**薄编排层**，不是轮子工厂：

- **自给自足** — 所有设计资产随 Skill 一起分发（风格库/布局库/交互组件库/图标库），不依赖外部 Skill 安装
- **文件落盘 > 上下文记忆** — Agent 的决策必须写入文件（plan.md、DESIGN.md、review/*.md），不靠聊天上下文记
- **Checkpoint 不可妥协** — 3 个硬停检查点的决策铁律（独立确认、禁止打包、可推荐不可替选）是核心约束，任何改动不能削弱
- **质检分层** — 不是所有阶段都需要 SubAgent，按成本和价值做选择（详见 `references/harness.md` §四）
- **反 AI Slop** — 每个设计决策必须有理由、每个 token 必须可追溯

### 可以贡献什么

| 类型 | 优先级 | 示例 |
|---|---|---|
| **新参考指南** | 高 | `references/` 下新增工具调用指南（如 Figma 集成） |
| **模板优化** | 高 | `templates/` 下改进 Brief/DESIGN.md/review 模板 |
| **Skill 协议优化** | 中 | SKILL.md 中 Phase 指令的明确性、边界判断、降级方案 |
| **设计哲学扩充** | 中 | `references/design-philosophies.md` 补充实际核验过的风格 |
| **脚本** | 低 | `scripts/` 下新增实用工具（token 提取增强、原型预览脚本等） |
| **文档翻译** | 低 | 英文版 README、日文版 CONTRIBUTING 等 |

### 代码规范

- Markdown 文件：中文优先，代码块明确标注语言
- 模板文件：用 `<!-- 注释 -->` 标注说明，保持模板干净
- Shell 脚本：`#!/usr/bin/env bash`，`set -e`，有清晰的彩色输出

## 行为准则

- 尊重他人的时间和劳动
- 建设性反馈，不人身攻击
- B 端 PM 和设计师的视角特别受重视——这是这个 Skill 的核心用户群

## 许可证

贡献的代码默认采用 MIT 许可证，与项目一致。
