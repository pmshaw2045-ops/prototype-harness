# 图标库扩充策略：IconPark 混合集成

> 来源：v2.5 icon 扩充 session（2026-07-31）
> 适用范围：prototype-harness icon-reference.md 的图标库维护

---

## 核心策略：扩充式嫁接，不替换

当前图标库采用双源架构：

1. **Phosphor Icons（基础层 · 42 个）**：保持不动。已在 product-manager.html 等示例中验证。
2. **IconPark by ByteDance（扩充层 · 25 个）**：追加到 `icon-reference.md` 的新分区。

### 为什么不是全量替换？

- Phosphor 的 42 个图标风格干净统一，在示例原型中经过验证
- 全量替换需要改动所有引用这些图标的文件（interaction-patterns.html、component-starter-kit.html 等）
- 混合模式让 Agent 在两个库中自由选择，覆盖面最大化

### 为什么是 IconPark？

| 维度 | IconPark | Phosphor |
|------|----------|----------|
| 总数 | 2,600+ | 1,000+ |
| 分类 | 29 类（含电商/办公/媒体） | 6 类（基础） |
| 主题 | 4 种（outline/filled/two-tone/multi-color） | 6 种（regular/bold/duotone 等） |
| 设计方 | 字节跳动（B端场景天然匹配） | Phosphor 社区 |
| 协议 | Apache 2.0 | MIT |

---

## 技术兼容性

### viewBox 统一策略

Phosphor 用 `viewBox="0 0 256 256"`，IconPark 原生用 `viewBox="0 0 48 48"`。

**解决方案**：所有 IconPark 图标统一重写为 `viewBox="0 0 256 256"` + `fill="currentColor"`。
渲染兼容性：只要 `width="1em" height="1em"` 统一设置，viewBox 只定义内部坐标系，不影响实际渲染尺寸。

### 风格转换

IconPark 的 outline 主题最接近 Phosphor Regular 风格：
- 线性描边 → 转换为 `fill="currentColor"` 实心路径
- 48×48 → 等比缩放路径坐标到 256×256 坐标系（×5.33）

---

## 精选清单原则

从 2,600 个 IconPark 图标中精选 25 个，筛选标准：

1. **B 端高频**：原型中出现概率 > 60%
2. **填补 Phosphor 空白**：当前 42 个图标未覆盖的场景
3. **跨行业通用**：不局限于特定垂直领域

### 已扩充的 25 个图标

| 场景分类 | 图标 | 数量 |
|----------|------|------|
| 电商/商品 | ShoppingCart, Package, Barcode, Truck | 4 |
| 金融/支付 | CreditCard, Wallet, Receipt | 3 |
| 文件/资源 | FilePdf, FileImage, FileCsv | 3 |
| 通讯/协作 | Phone, At, Send, ChatTeardrop | 4 |
| 开发/技术 | Code, Terminal, Database, Cloud | 4 |
| 位置/地图 | MapPin, Globe | 2 |
| 社交/反馈 | ThumbsUp, Star, Bookmark, Share | 4 |
| 天气/模式 | Sun, Moon | 2 |
| 企业/商务 | Building | 1 |
| 感知/设置 | EyeSlash, Palette | 2 |

---

## 后续扩充指南

当需要新增图标时：

1. 访问 IconPark 官网：https://iconpark.bytedance.com/official
2. 搜索目标图标 → 选择 Outline 主题
3. 复制 SVG 路径，等比缩放到 256×256 坐标系
4. 修改为 `fill="currentColor"` + `viewBox="0 0 256 256"` + `width="1em" height="1em"`
5. 追加到 `references/icon-reference.md` 的「IconPark 扩充」分区
6. 更新快速索引表
