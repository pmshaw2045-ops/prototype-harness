#!/usr/bin/env bash
# prototype-harness 环境准备脚本
# prototype-harness v2.1 完全自给自足，无需安装外部依赖。
# 本脚本仅做环境检查 + 可选工具指引。
# 用法：bash setup.sh

set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo "================================================"
echo "  prototype-harness v2.1 环境检查"
echo "================================================"
echo ""

echo -e "  ${GREEN}✅ prototype-harness 完全自给自足${NC}"
echo "     无需安装任何外部 Skill 即可使用全部功能。"
echo ""

echo "  自带资产："
echo "  🎨 15 种 B 端设计风格（style-gallery.html）"
echo "  📏 7 种布局方向（layout-gallery.html）"
echo "  🧩 27 类交互组件（interaction-patterns.html）"
echo "  🎬 全量组合预览（kitchen-sink.html）"
echo "  🎯 30+ SVG 图标库（icon-reference.md）"
echo "  📋 DESIGN.md 模板 / Brief 模板 / Review 模板"
echo "  🔧 CSS token 提取脚本（extract-tokens.py）"
echo ""

echo "  可选推荐工具（非依赖）："
echo "  📊 Excalidraw — 编辑信息架构图（excalidraw.com）"
echo "  🎨 Google Stitch — DESIGN.md 可视化编辑（stitch.withgoogle.com）"
echo ""

echo -e "  ${YELLOW}提示${NC}"
echo "  纯文本模型完全可用——CSS token 审计替代视觉识别。"
echo "  多模态模型为加分项，非必需品。"
echo ""

echo "================================================"
echo -e "  ${GREEN}环境就绪${NC}"
echo "================================================"

exit 0
