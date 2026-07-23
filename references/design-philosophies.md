# 设计风格决策树

> 本文是 prototype-harness 自带的设计风格参考，用于 Checkpoint 1 的"设计参考锚点"选择。
>
> **💡 视觉预览**：打开 `references/style-gallery.html` 查看 15 种 B 端核心风格的实时渲染效果（含暗色模式切换）。

---

## 15 种风格总览

prototype-harness 内置 15 种 B 端设计风格，按适用场景分类如下：

### 一、通用底座（适用所有 Surface）

| 风格 | 特征 | 适用 Surface |
|---|---|---|
| **Swiss Minimal** | 国际主义风格。高对比、网格系统、无衬线、零装饰。信息即界面。 | 全部 Surface |
| **Modern SaaS** | 现代 SaaS 风格。柔和渐变、大圆角卡片、舒适留白。 | 全部 Surface |
| **Warm Enterprise** | 温暖企业风。暖色调、人文气息、降低工具冰冷感。 | 全部 Surface |

### 二、数据密集型（Monitor / Compare）

| 风格 | 特征 | 适用 Surface |
|---|---|---|
| **数据看板** | 高信息密度、卡片式指标、数据可视化优先、KPI 突出 | Monitor / Compare / Decide |
| **Dark Terminal** | 暗色终端风格。暗底亮字、实时数据流、Bloomberg 风味 | Monitor / Command |

### 三、操作效率型（Operate / Configure）

| 风格 | 特征 | 适用 Surface |
|---|---|---|
| **Brutal Functional** | 粗野功能主义。极简无装饰、高密度、一键可达、效率至上 | Operate |
| **Soft Admin** | 柔和后台风。低饱和度、舒适间距、适合长时间使用 | Configure / Operate / Explore |
| **Linear Minimal** | Linear 风格。键盘优先、⌘K 导航、极简 UI、等宽数字 | Command / Operate |

### 四、现代设计语言（探索 & 决策）

| 风格 | 特征 | 适用 Surface |
|---|---|---|
| **Bento Grid** | Apple 风格不对称卡片网格。视觉层次分明。 | Explore / Monitor |
| **Ambient Depth** | 环境深度风格。多层半透明、光晕背景、细腻毛玻璃效果 | Explore / Decide |
| **AI-Native** | 对话式 AI 界面。流式文本、气泡对话、typing indicator | Explore / Command |
| **Dark Mode Pro** | 专业暗色模式。低亮度色彩、护眼优化、作为独立风格参考 | 全部 Surface |
| **Frosted Glass** | 毛玻璃风格。模糊背景、半透明层叠、现代感 | Explore |

### 五、金融终端型（Monitor）

| 风格 | 特征 | 适用 Surface |
|---|---|---|
| **Financial Dashboard** | Bloomberg 风格。暗底亮字、等宽数字、实时数据流、红涨绿跌 | Monitor |

### 六、文档融合型（Explore / Configure）

| 风格 | 特征 | 适用 Surface |
|---|---|---|
| **Notion Hybrid** | 文档+数据库混合。极简表面、零阴影、3px 圆角、纯文字为主、Sidebar 嵌套页面树 | Explore / Configure |

---

## 选择决策树

面对一个 B 端原型需求，按以下顺序收敛风格选择：

```
1. 先定 Surface 类型（Checkpoint 1 决策项 #1）
   │
   ├─ Monitor   → 数据看板（首选） / Dark Terminal / Financial Dashboard / Bento Grid
   ├─ Operate   → Brutal Functional（首选） / Linear Minimal / Warm Enterprise
   ├─ Compare   → Swiss Minimal（首选） / 数据看板 / Dark Terminal
   ├─ Configure → Soft Admin（首选） / Brutal Functional / Warm Enterprise / Notion Hybrid
   ├─ Decide    → 数据看板（首选） / Ambient Depth / Dark Mode Pro
   ├─ Explore   → Soft Admin（首选） / Bento Grid / Modern SaaS / Notion Hybrid
   └─ Command   → Linear Minimal（首选） / AI-Native / Dark Terminal

2. 再看数据密度
   │
   ├─ 一屏展示大量数据 → 数据看板 / Dark Terminal
   ├─ 一屏聚焦单一任务 → Brutal Functional / Linear Minimal
   └─ 一屏帮助决策     → Ambient Depth / Dark Mode Pro

3. 最后调质感
   │
   ├─ 内部系统 → Swiss Minimal / Soft Admin / Brutal Functional
   ├─ 对外展示 → Modern SaaS / Warm Enterprise / Frosted Glass
   └─ 特殊定位 → AI-Native（AI 产品） / Dark Terminal（开发者工具）

4. 输出：推荐 1 个首选 + 2 个备选，每个附一句理由
```

---

## 快速对照表

| Surface | 首选 | 备选 | 何时用 |
|---------|------|------|--------|
| Monitor 监控 | 数据看板 | Dark Terminal / Financial Dashboard / Bento Grid | 数据密集、实时刷新 |
| Operate 操作 | Brutal Functional | Linear Minimal / Warm Enterprise | 高频操作、效率优先 |
| Compare 对比 | Swiss Minimal | 数据看板 / Dark Terminal | 信息密度高、需要并排对比 |
| Configure 配置 | Soft Admin | Brutal Functional / Warm Enterprise / Notion Hybrid | 长时间使用、表单密集 |
| Decide 决策 | 数据看板 | Ambient Depth / Dark Mode Pro | 数据驱动判断、需要置信度 |
| Explore 探索 | Soft Admin | Bento Grid / Modern SaaS / Notion Hybrid | 浏览发现、知识库 |
| Command 命令 | Linear Minimal | AI-Native / Dark Terminal | 键盘驱动、⌘K 导航 |

---

## 注意事项

- 以上分类是快速参考，实际可用风格以 `references/style-gallery.html` 中的实时预览为准
- Checkpoint 1 的推荐应该基于 DESIGN.md 中的 token + Surface 类型，而非随意选
- 如果用户指定了竞品参考（如"像 Notion 那样"），优先从竞品方向推理而非从风格库硬选
- 每个风格卡片在 `style-gallery.html` 中均有暗色模式切换按钮，建议用户打开对比视觉效果
