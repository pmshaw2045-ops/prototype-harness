#!/usr/bin/env python3
"""
DESIGN.md → design-tokens.css 生成器

读取 Google Labs DESIGN.md 格式的 YAML front matter，
按标准化命名规范生成 :root {} CSS 变量块。

用法：
    python3 generate_tokens_css.py <DESIGN.md路径> [--output design-tokens.css]

输出：
    design-tokens.css — 标准化的 CSS 自定义属性文件

依赖：
    无外部依赖（纯 Python 标准库）
"""

import sys
import re
from pathlib import Path


# ── CSS 变量命名映射表 ──────────────────────────────────

COLOR_MAP = {
    "primary": "--c-primary",
    "primary-light": "--c-primary-l",
    "primary-dark": "--c-primary-d",
    "secondary": "--c-secondary",
    "accent": "--c-accent",
    "accent-hover": "--c-accent-h",
    "success": "--c-success",
    "warning": "--c-warn",
    "error": "--c-err",
    "background": "--c-bg",
    "surface": "--c-surface",
    "surface-raised": "--c-surface-r",
    "text-primary": "--c-t1",
    "text-secondary": "--c-t2",
    "text-tertiary": "--c-t3",
    "border": "--c-bd",
    "border-focus": "--c-bd-f",
}

TYPOGRAPHY_MAP = {
    "font-family-base": "--ff",
    "font-family-mono": "--ff-mono",
    "font-size-xs": "--fs-xs",
    "font-size-sm": "--fs-sm",
    "font-size-base": "--fs-b",
    "font-size-lg": "--fs-lg",
    "font-size-xl": "--fs-xl",
    "font-size-2xl": "--fs-2xl",
    "font-size-3xl": "--fs-3xl",
    "font-weight-medium": "--fw-m",
    "font-weight-semibold": "--fw-sb",
    "font-weight-bold": "--fw-b",
    "line-height-tight": "--lh-tight",
    "line-height-normal": "--lh-normal",
    "line-height-relaxed": "--lh-relaxed",
}

SPACING_MAP = {
    "xs": "--sp-xs",
    "sm": "--sp-sm",
    "md": "--sp-md",
    "lg": "--sp-lg",
    "xl": "--sp-xl",
    "2xl": "--sp-2xl",
    "page-padding-x": "--layout-page-px",
    "page-padding-y": "--layout-page-py",
    "card-padding": "--layout-card-p",
    "section-gap": "--layout-section-gap",
    "table-cell-padding": "--layout-table-cell-p",
    "button-padding": "--layout-btn-p",
    "form-item-gap": "--layout-form-gap",
}

SHADOW_MAP = {
    "sm": "--sh-sm",
    "md": "--sh-md",
    "lg": "--sh-lg",
    "xl": "--sh-xl",
}

RADIUS_MAP = {
    "sm": "--r-sm",
    "md": "--r-md",
    "lg": "--r-lg",
    "xl": "--r-xl",
    "full": "--r-f",
}

MOTION_MAP = {
    "interactive": "--motion-interactive",
    "appear": "--motion-appear",
}

# 需要跳过的键（meta / 文档性字段，非视觉 token）
SKIP_KEYS = {
    "colors": set(),
    "typography": {"font-weight-normal"},   # 400 是浏览器默认值，无需声明
    "spacing": {"scale-unit"},              # 基准单位，非视觉 token
    "shadows": {"none"},                    # 默认值
    "radius": {"none"},                     # 默认值
    "motion": {"usage"},                    # 说明文字
}

DOMAIN_ORDER = [
    ("colors", COLOR_MAP, "Colors"),
    ("typography", TYPOGRAPHY_MAP, "Typography"),
    ("spacing", SPACING_MAP, "Spacing"),
    ("shadows", SHADOW_MAP, "Shadows"),
    ("radius", RADIUS_MAP, "Radius"),
    ("motion", MOTION_MAP, "Motion"),
]


# ── 轻量 YAML 解析器 ────────────────────────────────────

def extract_yaml_front_matter(md_text: str) -> dict:
    """从 Markdown 文件中提取 YAML front matter（--- 之间的内容）。

    只处理顶层两级的简单映射（key: value），不做完整 YAML 解析。
    足以覆盖 DESIGN.md 的结构。
    """
    # 定位 front matter 边界
    lines = md_text.split("\n")
    if not lines or lines[0].strip() != "---":
        # 没有 YAML front matter —— 可能整个文件就是 YAML
        # 尝试从 ```yaml 代码块中提取
        in_block = False
        yaml_lines = []
        for line in lines:
            if line.strip().startswith("```yaml") or line.strip().startswith("```yml"):
                in_block = True
                continue
            if in_block and line.strip() == "```":
                break
            if in_block:
                yaml_lines.append(line)
        if yaml_lines:
            lines = yaml_lines
        else:
            print("警告：未检测到 YAML front matter 或 ```yaml 代码块，尝试整体解析")
            # 把整个文件当 YAML 解析
            pass

    # 找到第二个 ---（如果有的话）
    start_idx = 0
    end_idx = len(lines)
    if lines[0].strip() == "---":
        start_idx = 1
        for i in range(1, len(lines)):
            if lines[i].strip() == "---":
                end_idx = i
                break

    yaml_lines = lines[start_idx:end_idx]

    # 手动解析：跟踪缩进和当前域
    result = {}
    current_domain = None

    for raw_line in yaml_lines:
        # 跳过空行和纯注释行
        stripped = raw_line.strip()
        if not stripped or stripped.startswith("#"):
            continue

        # 去掉行内注释（简单处理：只在引号外处理）
        # 对于 "cubic-bezier(...)" 这类值，不能简单 split("#")
        # 策略：如果 # 前面是空格，且在引号外，则去掉
        comment_pos = _find_comment_pos(raw_line)
        if comment_pos is not None:
            line_content = raw_line[:comment_pos].rstrip()
        else:
            line_content = raw_line.rstrip()

        # 判断缩进级别
        indent = len(raw_line) - len(raw_line.lstrip(" "))

        if indent == 0:
            # 顶层键 —— 域声明（如 colors:, typography:）
            key = line_content.rstrip(":").strip()
            if key:
                result[key] = {}
                current_domain = key
        elif indent >= 2 and current_domain:
            # 域内的键值对
            if ":" in line_content:
                # 处理多行值（如 motion.usage: |）
                key_part, _, value_part = line_content.partition(":")
                key = key_part.strip()
                value = value_part.strip()

                # 去掉值的引号
                if value.startswith('"') and value.endswith('"'):
                    value = value[1:-1]
                elif value.startswith("'") and value.endswith("'"):
                    value = value[1:-1]

                # 跳过空值和文档性字段
                if not value or value == "":
                    continue
                if value in ("|", ">", "|-", ">-"):
                    # 多行字符串标记，跳过值本身
                    continue

                # 跳过被标记为 skip 的键
                if current_domain in SKIP_KEYS and key in SKIP_KEYS[current_domain]:
                    continue

                if current_domain in result:
                    result[current_domain][key] = value

    return result


def _find_comment_pos(line: str) -> int | None:
    """找到行内注释 # 的位置，考虑引号内的 # 不算注释。"""
    in_single = False
    in_double = False
    for i, ch in enumerate(line):
        if ch == "'" and not in_double:
            in_single = not in_single
        elif ch == '"' and not in_single:
            in_double = not in_double
        elif ch == "#" and not in_single and not in_double:
            # 检查前面是否是空格或行首
            if i == 0 or line[i - 1] == " ":
                return i
    return None


# ── CSS 生成 ───────────────────────────────────────────

def generate_css(tokens: dict) -> str:
    """从解析后的 token 字典生成 :root {} CSS 块。"""
    lines = [":root {"]
    domain_warnings = []
    missing_count = 0
    generated_count = 0

    for domain, mapping, label in DOMAIN_ORDER:
        if domain not in tokens:
            domain_warnings.append(f"域 '{domain}' 未找到，已跳过")
            continue

        domain_tokens = tokens[domain]
        if not domain_tokens:
            domain_warnings.append(f"域 '{domain}' 为空，已跳过")
            continue

        lines.append(f"  /* {label} */")
        domain_missing = 0
        for yaml_key, css_var in mapping.items():
            if yaml_key in domain_tokens:
                value = domain_tokens[yaml_key]
                value = value.replace('"', "'")
                lines.append(f"  {css_var}: {value};")
                generated_count += 1
            else:
                domain_missing += 1

        if domain_missing > 0:
            missing_count += domain_missing
            domain_warnings.append(
                f"域 '{domain}': {domain_missing} 个 token 未定义（共 {len(mapping)} 个），已跳过"
            )

    lines.append("}")

    css_output = "\n".join(lines) + "\n"

    # 汇总警告
    if domain_warnings:
        print(f"⚠ 缺失 {missing_count} 个 token（详见下方）：", file=sys.stderr)
        for w in domain_warnings:
            print(f"  {w}", file=sys.stderr)

    return css_output


# ── 入口 ────────────────────────────────────────────────

def main():
    if len(sys.argv) < 2:
        print("用法: python3 generate_tokens_css.py <DESIGN.md> [--output design-tokens.css]")
        print()
        print("示例:")
        print("  python3 generate_tokens_css.py templates/DESIGN.md")
        print("  python3 generate_tokens_css.py plan/DESIGN.md --output output/design-tokens.css")
        sys.exit(1)

    input_path = Path(sys.argv[1])
    output_path = "design-tokens.css"

    for i, arg in enumerate(sys.argv):
        if arg == "--output" and i + 1 < len(sys.argv):
            output_path = sys.argv[i + 1]
        elif arg.startswith("--output="):
            output_path = arg.split("=", 1)[1]

    if not input_path.exists():
        print(f"错误: 文件不存在: {input_path}", file=sys.stderr)
        sys.exit(1)

    # 读取
    with open(input_path, "r", encoding="utf-8") as f:
        md_text = f.read()

    # 解析
    tokens = extract_yaml_front_matter(md_text)

    if not tokens:
        print("错误: 未能从 DESIGN.md 中提取到任何 token", file=sys.stderr)
        print("请确认文件包含 YAML front matter (--- ... ---)", file=sys.stderr)
        sys.exit(1)

    # 生成 CSS
    css_output = generate_css(tokens)

    # 写入
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(css_output)

    # 统计
    var_count = css_output.count("--")
    domain_count = sum(1 for d, _, _ in DOMAIN_ORDER if d in tokens and tokens[d])

    print(f"✅ design-tokens.css 已生成: {output_path}")
    print(f"   来源: {input_path.name}")
    print(f"   域数: {domain_count}/6")
    print(f"   CSS 变量: {var_count} 个")


if __name__ == "__main__":
    main()
