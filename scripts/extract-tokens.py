#!/usr/bin/env python3
"""
HTML CSS Token 提取脚本
从 HTML 另存为文件中提取 CSS 变量和样式规则，用于存量迭代的素材采集。

用法：
    python3 extract-tokens.py <input.html> [--output tokens.md]

输出：
    tokens.md — 提取的 CSS token 清单（colors / typography / spacing / shadows / radius）

依赖：
    pip install beautifulsoup4 cssutils
"""

import sys
import re
from pathlib import Path
from collections import defaultdict


def extract_css_variables(css_text: str) -> dict:
    """提取 CSS 自定义属性（--xxx 变量）"""
    variables = {}
    var_pattern = re.compile(r'(--[\w-]+)\s*:\s*([^;]+);')
    for match in var_pattern.finditer(css_text):
        name = match.group(1).strip()
        value = match.group(2).strip()
        variables[name] = value
    return variables


def extract_colors(css_text: str, variables: dict) -> list:
    """提取颜色值"""
    colors = []
    # hex 颜色
    hex_pattern = re.compile(r'(#[0-9a-fA-F]{3,8})\b')
    colors.extend(hex_pattern.findall(css_text))

    # rgb/rgba
    rgb_pattern = re.compile(r'rgba?\([^)]+\)')
    colors.extend(rgb_pattern.findall(css_text))

    # 从 CSS 变量中提取颜色类变量
    for name, value in variables.items():
        if any(kw in name.lower() for kw in ['color', 'bg', 'background', 'accent', 'primary', 'secondary', 'text', 'border', 'shadow']):
            colors.append(f"{name}: {value}")

    return list(set(colors))


def extract_fonts(css_text: str, variables: dict) -> list:
    """提取字体信息"""
    fonts = []
    font_pattern = re.compile(r"font-family\s*:\s*([^;]+);", re.IGNORECASE)
    for match in font_pattern.finditer(css_text):
        fonts.append(match.group(1).strip())

    # 字号
    size_pattern = re.compile(r"font-size\s*:\s*([^;]+);", re.IGNORECASE)
    for match in size_pattern.finditer(css_text):
        fonts.append(f"font-size: {match.group(1).strip()}")

    return fonts


def extract_spacing(css_text: str, variables: dict) -> list:
    """提取间距和尺寸"""
    spacing = []
    for prop in ['padding', 'margin', 'gap', 'width', 'height']:
        pattern = re.compile(rf'{prop}\s*:\s*([^;]+);', re.IGNORECASE)
        for match in pattern.finditer(css_text):
            value = match.group(1).strip()
            if prop in ('width', 'height') and '%' in value:
                continue  # 跳过百分比宽度（不固定）
            spacing.append(f"{prop}: {value}")
    return spacing


def extract_radius(css_text: str) -> list:
    """提取圆角值"""
    radius = []
    pattern = re.compile(r'border-radius\s*:\s*([^;]+);', re.IGNORECASE)
    for match in pattern.finditer(css_text):
        radius.append(match.group(1).strip())
    return list(set(radius))


def extract_shadows(css_text: str) -> list:
    """提取阴影值"""
    shadows = []
    pattern = re.compile(r'box-shadow\s*:\s*([^;]+);', re.IGNORECASE)
    for match in pattern.finditer(css_text):
        shadows.append(match.group(1).strip())
    return list(set(shadows))


def main():
    if len(sys.argv) < 2:
        print("用法: python3 extract-tokens.py <input.html> [--output tokens.md]")
        sys.exit(1)

    input_path = Path(sys.argv[1])
    output_path = "tokens.md"

    for i, arg in enumerate(sys.argv):
        if arg == "--output" and i + 1 < len(sys.argv):
            output_path = sys.argv[i + 1]

    if not input_path.exists():
        print(f"错误: 文件不存在: {input_path}")
        sys.exit(1)

    with open(input_path, 'r', encoding='utf-8', errors='ignore') as f:
        html_text = f.read()

    # 提取所有 <style> 标签内容
    style_pattern = re.compile(r'<style[^>]*>(.*?)</style>', re.DOTALL | re.IGNORECASE)
    all_css = '\n'.join(style_pattern.findall(html_text))

    # 也提取内联 style 属性
    inline_pattern = re.compile(r'style="([^"]*)"', re.IGNORECASE)
    inline_styles = inline_pattern.findall(html_text)

    # 分析
    variables = extract_css_variables(all_css)
    colors = extract_colors(all_css, variables)
    fonts = extract_fonts(all_css, variables)
    spacing = list(set(extract_spacing(all_css, variables)))
    radius = extract_radius(all_css)
    shadows = extract_shadows(all_css)

    # 生成 tokens.md
    lines = []
    lines.append("# 提取的 CSS Token")
    lines.append("")
    lines.append(f"> 来源: `{input_path.name}`")
    lines.append(f"> 提取时间: {Path(output_path).stat().st_mtime if Path(output_path).exists() else 'N/A'}")
    lines.append("")
    lines.append("## Colors")
    lines.append("")
    if colors:
        for c in sorted(colors)[:30]:
            lines.append(f"- `{c}`")
    else:
        lines.append("- （未提取到颜色值）")
    lines.append("")
    lines.append("## Typography")
    lines.append("")
    if fonts:
        for f in sorted(set(fonts))[:15]:
            lines.append(f"- `{f}`")
    else:
        lines.append("- （未提取到字体信息）")
    lines.append("")
    lines.append("## Spacing & Dimensions")
    lines.append("")
    if spacing:
        for s in sorted(spacing)[:20]:
            lines.append(f"- `{s}`")
    else:
        lines.append("- （未提取到间距值）")
    lines.append("")
    lines.append("## Border Radius")
    lines.append("")
    if radius:
        for r in sorted(radius):
            lines.append(f"- `{r}`")
    else:
        lines.append("- （未提取到圆角值）")
    lines.append("")
    lines.append("## Box Shadows")
    lines.append("")
    if shadows:
        for s in sorted(shadows):
            lines.append(f"- `{s}`")
    else:
        lines.append("- （未提取到阴影值）")
    lines.append("")
    lines.append("## CSS Variables")
    lines.append("")
    if variables:
        color_vars = {k: v for k, v in variables.items()
                      if any(kw in k.lower() for kw in ['color', 'bg', 'background', 'accent', 'primary', 'secondary', 'text', 'border', 'shadow', 'font', 'spacing', 'radius'])}
        for name, value in sorted(color_vars.items()):
            lines.append(f"- `{name}`: `{value}`")
    else:
        lines.append("- （未提取到 CSS 变量）")
    lines.append("")

    with open(output_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))

    print(f"✅ Token 提取完成: {output_path}")
    print(f"   - 颜色: {len(colors)} 个")
    print(f"   - 字体: {len(set(fonts))} 个")
    print(f"   - 间距: {len(spacing)} 个")
    print(f"   - 圆角: {len(radius)} 个")
    print(f"   - 阴影: {len(shadows)} 个")
    print(f"   - CSS变量: {len(variables)} 个")


if __name__ == "__main__":
    main()
