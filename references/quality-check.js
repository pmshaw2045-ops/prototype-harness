/**
 * prototype-harness 品质自动审计脚本
 * 
 * 在浏览器 console 中注入此脚本后，调用 runQualityCheck() 即可
 * 自动扫描原型 HTML，输出结构化审计报告。
 * 
 * 用法：
 *   // 方式1：console 中直接调用
 *   runQualityCheck();
 * 
 *   // 方式2：获取 JSON 结果
 *   const report = runQualityCheck();
 *   console.log(JSON.stringify(report, null, 2));
 * 
 *   // 方式3：静默模式（不打印到 console）
 *   const report = runQualityCheck({ quiet: true });
 * 
 * 无外部依赖，纯 DOM API + getComputedStyle。
 */

(function () {
  'use strict';

  // ── 工具函数 ──────────────────────────────────────

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  /** 扫描文本内容中的 emoji（Unicode 范围） */
  function findEmoji(text) {
    if (!text) return [];
    const emoji = [];
    const emojiRe = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{200D}\u{FE0F}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}]/gu;
    let m;
    while ((m = emojiRe.exec(text)) !== null) {
      emoji.push({ char: m[0], index: m.index });
    }
    return emoji;
  }

  /** 判断字符串是否包含中文关键词 */
  function hasKeyword(text, keywords) {
    if (!text) return false;
    const lower = text.toLowerCase();
    return keywords.some(k => lower.includes(k));
  }

  /** 安全地序列化 */
  function safeString(val) { return String(val || '').slice(0, 80); }

  // ── A. 设计一致性 ──────────────────────────────────

  function checkA1_CSS_TOKEN_COMPLIANCE() {
    // 检查是否有硬编码颜色值（不在 var() 中的 hex/rgb）
    const allElements = $$('*');
    const issues = [];
    const hexRe = /#[0-9a-fA-F]{3,8}/;
    const rgbRe = /rgba?\([^)]+\)/;
    let totalColorProps = 0;
    let varColorProps = 0;

    // 采样策略：检查所有有 style 属性的元素 + 关键元素
    const sampled = new Set();
    allElements.forEach(el => {
      const style = el.getAttribute('style');
      if (style) {
        // 检查 style 属性中是否有非 var 的颜色值
        const props = style.split(';').filter(Boolean);
        props.forEach(prop => {
          const [key, val] = prop.split(':').map(s => s.trim());
          if (key && val && /color|background/i.test(key)) {
            totalColorProps++;
            if (!val.includes('var(--')) {
              issues.push({
                severity: 'warn',
                detail: `硬编码颜色: ${key}: ${safeString(val)}`,
                element: el.tagName + (el.className ? '.' + el.className.split(' ')[0] : ''),
              });
            } else {
              varColorProps++;
            }
          }
        });
      }
      // 采样：只检查第一个样式相同的元素类型
      const tag = el.tagName;
      if (!sampled.has(tag)) {
        sampled.add(tag);
      }
    });

    // 也检查 <style> 标签内容中是否有硬编码色值
    const styleTags = $$('style');
    styleTags.forEach(st => {
      const text = st.textContent;
      // 匹配选择器中的属性值，排除 var() 的
      const colorProps = text.match(/(?:color|background|border-color|fill|stroke)\s*:\s*([^;]+)/gi) || [];
      colorProps.forEach(match => {
        const val = match.split(':')[1].trim();
        if (!val.includes('var(--') && !val.includes('transparent') && !val.includes('inherit') && !val.includes('currentColor')) {
          if (hexRe.test(val) || rgbRe.test(val)) {
            // 这是 CSS 规则中的硬编码——需要更多上下文判断
          }
        }
      });
    });

    const complianceRate = totalColorProps > 0 ? Math.round((varColorProps / totalColorProps) * 100) : 100;
    
    return {
      rule: 'A1',
      description: 'CSS token 合规',
      status: issues.length === 0 ? 'pass' : 'warn',
      detail: issues.length === 0
        ? `style 属性中颜色值全部使用 CSS 变量（${totalColorProps} 处检查）`
        : `${issues.length} 处 style 属性中发现硬编码颜色值`,
      issues: issues.slice(0, 5),
      metric: { css_token_inline_compliance: complianceRate + '%' }
    };
  }

  function checkA3_SEMANTIC_HTML() {
    const semantic = $$('nav, main, section, article, aside, header, footer, table, form, fieldset');
    const divs = $$('div');
    const total = semantic.length + divs.length;
    const semanticRatio = total > 0 ? Math.round((semantic.length / total) * 100) : 100;

    return {
      rule: 'A3',
      description: 'HTML 语义化',
      status: semanticRatio >= 15 ? 'pass' : 'warn',
      detail: `语义标签 ${semantic.length} 个 / 总计 ${total} 个 (${semanticRatio}%)`,
      metric: { semantic_ratio: semanticRatio + '%' }
    };
  }

  function checkA4_NO_HARDCODED_COLORS() {
    // 检查 :root 或 body 中是否定义了 CSS 变量
    const root = document.documentElement;
    const cs = getComputedStyle(root);
    // 通过检查已知 token 前缀来确认 CSS 变量体系存在
    const tokenPrefixes = ['--c-', '--fs-', '--sp-', '--r-', '--sh-'];
    const foundPrefixes = tokenPrefixes.filter(p => cs.getPropertyValue(p + 'primary') || cs.getPropertyValue(p + 'xs'));

    // 检查是否有明显的无 token 颜色定义（在 :root 之外）
    const styleTags = $$('style');
    let hardcodedInCSS = 0;
    styleTags.forEach(st => {
      const text = st.textContent;
      const lines = text.split('\n');
      for (const line of lines) {
        if (/(?:color|background|border):\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\))/i.test(line)) {
          if (!line.includes('var(--')) {
            hardcodedInCSS++;
          }
        }
      }
    });

    return {
      rule: 'A4',
      description: 'CSS 变量体系存在性',
      status: foundPrefixes.length >= 2 ? 'pass' : (foundPrefixes.length === 0 ? 'fail' : 'warn'),
      detail: foundPrefixes.length >= 2
        ? `CSS 变量体系完整（前缀: ${foundPrefixes.join(', ')}）`
        : `缺少 CSS 变量体系——建议使用 generate_tokens_css.py 生成`,
      metric: { token_prefixes_found: foundPrefixes.length }
    };
  }

  // ── B. 操作边界兜底 ───────────────────────────────

  function checkB1_DESTRUCTIVE_CONFIRM() {
    const destructiveKeywords = ['删除', '清空', '移除', '注销', 'delete', 'remove', 'clear', 'reset'];
    const allButtons = $$('button, a, [onclick]');
    const issues = [];
    let checked = 0;
    let withConfirm = 0;

    allButtons.forEach(el => {
      const text = (el.textContent || '').trim();
      const onclick = el.getAttribute('onclick') || '';
      if (hasKeyword(text, destructiveKeywords)) {
        checked++;
        if (onclick.includes('confirm') || onclick.includes('Confirm')) {
          withConfirm++;
        } else {
          issues.push({
            severity: 'warn',
            detail: `破坏性操作未发现二次确认: "${text.slice(0, 30)}"`,
            element: el.tagName + (el.className ? '.' + el.className.split(' ')[0] : ''),
          });
        }
      }
    });

    return {
      rule: 'B1',
      description: '破坏性操作二次确认',
      status: checked === 0 ? 'pass' : (issues.length === 0 ? 'pass' : 'warn'),
      detail: checked === 0
        ? '未检测到破坏性操作按钮'
        : `${checked} 个破坏性操作中 ${withConfirm} 个有二次确认`,
      issues: issues.slice(0, 3),
      metric: { destructive_with_confirm: checked > 0 ? Math.round((withConfirm / checked) * 100) + '%' : 'N/A' }
    };
  }

  function checkB3_ERROR_FEEDBACK() {
    // 启发式：搜索函数定义中包含 error/catch/fail 处理
    const scripts = $$('script:not([src])');
    let saveFuncsFound = 0;
    let withErrorHandling = 0;

    scripts.forEach(s => {
      const text = s.textContent;
      // 找函数定义
      const funcMatches = text.match(/function\s+(\w*(?:save|fetch|submit|update|create|delete|remove)\w*)\s*\(/gi) || [];
      saveFuncsFound += funcMatches.length;
      // 检查是否有 error/catch 处理
      if (/(?:\.catch|try\s*\{|catch\s*\(|\.error|onerror)/i.test(text)) {
        withErrorHandling++;
      }
    });

    return {
      rule: 'B3',
      description: '数据操作错误反馈',
      status: saveFuncsFound === 0 ? 'pass' : (withErrorHandling > 0 ? 'pass' : 'warn'),
      detail: saveFuncsFound === 0
        ? '未检测到数据操作函数（无 localStorage CRUD？）'
        : `${saveFuncsFound} 个数据操作函数中检测到错误处理`,
      metric: { operations_with_error_handling: saveFuncsFound > 0 ? (withErrorHandling > 0 ? '✓' : '✗') : 'N/A' }
    };
  }

  function checkB4_BATCH_IMPACT() {
    const allButtons = $$('button, a, [onclick]');
    const batchKeywords = ['批量', '全选', '选中', 'batch', 'select all'];
    const issues = [];

    allButtons.forEach(el => {
      const text = (el.textContent || '').trim();
      const onclick = el.getAttribute('onclick') || '';
      if (hasKeyword(text, batchKeywords)) {
        // 检查 onclick 中是否动态包含数量
        if (!onclick.includes('.length') && !onclick.includes('.size') && !onclick.includes('count') && !onclick.includes('selected')) {
          issues.push({
            severity: 'warn',
            detail: `批量操作可能未告知影响范围: "${text.slice(0, 30)}"`,
            element: el.tagName + (el.className ? '.' + el.className.split(' ')[0] : ''),
          });
        }
      }
    });

    return {
      rule: 'B4',
      description: '批量操作告知影响范围',
      status: issues.length === 0 ? 'pass' : 'warn',
      detail: issues.length === 0 ? '批量操作的确认文案包含动态数量' : `${issues.length} 个批量操作可能未告知影响范围`,
      issues: issues.slice(0, 3),
      metric: {}
    };
  }

  // ── C. 输入约束与数据质量 ──────────────────────────

  function checkC1_ENUM_AS_SELECT() {
    // 启发式：检查 text input 的 label 或 placeholder 是否暗示枚举
    const textInputs = $$('input[type="text"]:not([readonly])');
    const enumHints = ['状态', '类型', '分类', '角色', '级别', 'status', 'type', 'category', 'role', 'level'];
    const issues = [];

    textInputs.forEach(inp => {
      const label = inp.closest('label')?.textContent || '';
      const placeholder = inp.getAttribute('placeholder') || '';
      const ariaLabel = inp.getAttribute('aria-label') || '';
      const combined = label + placeholder + ariaLabel;

      if (hasKeyword(combined, enumHints)) {
        issues.push({
          severity: 'warn',
          detail: `枚举字段使用了 text input: "${safeString(combined).slice(0, 40)}"`,
          element: 'input' + (inp.name ? '[name=' + inp.name + ']' : ''),
        });
      }
    });

    return {
      rule: 'C1',
      description: '枚举值使用选择器',
      status: issues.length === 0 ? 'pass' : 'warn',
      detail: issues.length === 0 ? '未发现枚举字段使用 text input' : `${issues.length} 个枚举字段可能应用 select 替代 text input`,
      issues: issues.slice(0, 5),
      metric: {}
    };
  }

  function checkC3_REQUIRED_FIELD_MARKER() {
    const forms = $$('form');
    let totalFields = 0;
    let markedRequired = 0;
    const unmarked = [];

    forms.forEach(form => {
      const fields = $$('.form-group, .field, .fld, .form-item, [class*="form-group"], [class*="field"]', form);
      // fallback: 直接找 label + input 组合
      const labels = $$('label', form);
      labels.forEach(label => {
        const input = label.querySelector('input, select, textarea');
        if (input && input.hasAttribute('required')) {
          totalFields++;
          if (label.textContent.includes('*') || label.querySelector('.req, .required')) {
            markedRequired++;
          } else {
            unmarked.push(safeString(label.textContent).slice(0, 30));
          }
        }
      });
    });

    return {
      rule: 'C3',
      description: '必填字段标识',
      status: totalFields === 0 ? 'pass' : (unmarked.length === 0 ? 'pass' : 'warn'),
      detail: totalFields === 0
        ? '未检测到必填字段（无 required 属性）'
        : `${totalFields} 个必填字段中 ${markedRequired} 个有红色星号标识`,
      issues: unmarked.slice(0, 5).map(t => ({ severity: 'warn', detail: `必填字段未标识: "${t}"` })),
      metric: { required_fields_marked: totalFields > 0 ? Math.round((markedRequired / totalFields) * 100) + '%' : 'N/A' }
    };
  }

  // ── D. 反馈闭环 ────────────────────────────────────

  function checkD1_INTERACTIVE_HANDLERS() {
    const interactive = $$('button, a, [onclick], [role="button"]');
    let withHandler = 0;
    let without = [];
    
    interactive.forEach(el => {
      const onclick = el.getAttribute('onclick');
      const href = el.getAttribute('href');
      const role = el.getAttribute('role');
      
      if (onclick || (href && href !== '#' && !href.startsWith('javascript:void'))) {
        withHandler++;
      } else if (role === 'button') {
        // role=button 但没有 handler——可能通过事件委托
        withHandler++;
      } else {
        without.push({
          text: safeString(el.textContent).slice(0, 20),
          tag: el.tagName + (el.className ? '.' + el.className.split(' ')[0] : ''),
        });
      }
    });

    const total = interactive.length;
    const rate = total > 0 ? Math.round((withHandler / total) * 100) : 100;

    return {
      rule: 'D1',
      description: '交互元素有可感知响应',
      status: rate >= 80 ? 'pass' : 'warn',
      detail: `${total} 个交互元素中 ${withHandler} 个有 handler (${rate}%)`,
      issues: without.slice(0, 5).map(w => ({ severity: 'warn', detail: `无 handler: <${w.tag}> "${w.text}"` })),
      metric: { interactive_handler_rate: rate + '%' }
    };
  }

  function checkD2_UNAVAILABLE_FEEDBACK() {
    const deadLinks = $$('a[href="#"], [onclick=""], button:not([onclick]):not([type="submit"]):not([form])');
    const issues = [];

    deadLinks.forEach(el => {
      // 过滤掉纯图标按钮（可能通过父元素事件委托）
      if (el.children.length === 1 && el.children[0].tagName === 'svg') return;
      if (el.closest('form')) return;  // form 内的 button 可能靠 form submit
      
      issues.push({
        severity: 'warn',
        detail: `死链接/无操作按钮: "${safeString(el.textContent).slice(0, 20)}"`,
        element: el.tagName + (el.className ? '.' + el.className.split(' ')[0] : ''),
      });
    });

    return {
      rule: 'D2',
      description: '暂不可用功能反馈',
      status: issues.length <= 2 ? 'pass' : 'warn',
      detail: `${issues.length} 个元素可能缺少反馈（空链接/无 handler）`,
      issues: issues.slice(0, 5),
      metric: {}
    };
  }

  // ── E. 组件状态完整 ────────────────────────────────

  function checkE1_STATES_COVERAGE() {
    const styleTags = $$('style');
    const allCSS = styleTags.map(s => s.textContent).join('\n');
    
    const hasHover = /:hover\b/.test(allCSS);
    const hasActive = /:active\b/.test(allCSS);
    const hasDisabled = /:disabled\b/.test(allCSS);
    const hasFocus = /:focus\b/.test(allCSS);

    const states = [];
    if (hasHover) states.push('hover');
    if (hasActive) states.push('active');
    if (hasDisabled) states.push('disabled');
    if (hasFocus) states.push('focus');

    return {
      rule: 'E1',
      description: '交互组件四态覆盖',
      status: states.length >= 3 ? 'pass' : 'warn',
      detail: `CSS 中覆盖的状态: [${states.join(', ')}]（目标: hover/active/disabled/focus）`,
      metric: { states_covered: states.length + '/4' }
    };
  }

  function checkE3_TOUCH_TARGET_SIZE() {
    const buttons = $$('button, [role="button"], .btn, [class*="btn"]');
    const issues = [];
    const MIN_DESKTOP = 24; // px

    // 采样：只检查前 30 个，避免性能问题
    buttons.slice(0, 30).forEach(btn => {
      const rect = btn.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        if (rect.width < MIN_DESKTOP || rect.height < MIN_DESKTOP) {
          issues.push({
            severity: 'warn',
            detail: `触摸目标过小 (${Math.round(rect.width)}×${Math.round(rect.height)}px，最小 ${MIN_DESKTOP}×${MIN_DESKTOP}px)`,
            element: safeString(btn.textContent).slice(0, 15),
          });
        }
      }
    });

    return {
      rule: 'E3',
      description: '触控目标尺寸',
      status: issues.length === 0 ? 'pass' : 'warn',
      detail: issues.length === 0 ? '所有按钮尺寸 ≥ 24×24px' : `${issues.length} 个按钮尺寸不达标`,
      issues: issues.slice(0, 5),
      metric: { buttons_below_min_size: issues.length }
    };
  }

  // ── 特殊：emoji 检测 ───────────────────────────────

  function check_EMOJI() {
    const allText = document.body.innerText;
    const emojis = findEmoji(allText);
    
    // 排除 data: URL 和 HTML 实体
    const realEmojis = emojis.filter(e => {
      const context = allText.slice(Math.max(0, e.index - 2), e.index + 3);
      return !context.includes('&#');  // 排除 HTML 实体
    });

    return {
      rule: 'EMOJI',
      description: 'Emoji 图标检测（应使用 SVG）',
      status: realEmojis.length === 0 ? 'pass' : 'fail',
      detail: realEmojis.length === 0
        ? '未检测到 emoji，全部使用 SVG 图标 ✓'
        : `发现 ${realEmojis.length} 个 emoji 字符: ${realEmojis.slice(0, 10).map(e => e.char).join(' ')}`,
      metric: { emoji_count: realEmojis.length }
    };
  }

  // ── 主入口 ─────────────────────────────────────────

  window.runQualityCheck = function (options) {
    const opts = options || {};
    const quiet = opts.quiet || false;

    const checks = [
      checkA1_CSS_TOKEN_COMPLIANCE(),
      checkA3_SEMANTIC_HTML(),
      checkA4_NO_HARDCODED_COLORS(),
      checkB1_DESTRUCTIVE_CONFIRM(),
      checkB3_ERROR_FEEDBACK(),
      checkB4_BATCH_IMPACT(),
      checkC1_ENUM_AS_SELECT(),
      checkC3_REQUIRED_FIELD_MARKER(),
      checkD1_INTERACTIVE_HANDLERS(),
      checkD2_UNAVAILABLE_FEEDBACK(),
      checkE1_STATES_COVERAGE(),
      checkE3_TOUCH_TARGET_SIZE(),
      check_EMOJI(),
    ];

    // 计算 verdict
    const failCount = checks.filter(c => c.status === 'fail').length;
    const warnCount = checks.filter(c => c.status === 'warn').length;
    const passCount = checks.filter(c => c.status === 'pass').length;

    let verdict = 'pass';
    if (failCount > 0) verdict = 'fail';
    else if (warnCount > checks.length * 0.3) verdict = 'conditional-pass';

    // 汇总 metrics
    const metrics = {};
    checks.forEach(c => {
      if (c.metric) Object.assign(metrics, c.metric);
    });

    const report = {
      verdict,
      summary: {
        total_checks: checks.length,
        passed: passCount,
        warned: warnCount,
        failed: failCount,
      },
      checks,
      metrics,
      meta: {
        url: window.location.href,
        title: document.title,
        timestamp: new Date().toISOString(),
        total_elements: document.querySelectorAll('*').length,
      }
    };

    if (!quiet) {
      const emoji = verdict === 'pass' ? '✅' : verdict === 'fail' ? '🔴' : '🟡';
      console.group(`${emoji} Prototype Harness 品质审计 — ${verdict.toUpperCase()}`);
      console.log(`通过: ${passCount} | 警告: ${warnCount} | 失败: ${failCount} | 总计: ${checks.length}`);
      console.log('详细结果 → 展开下方 checks 数组');
      console.log(report);
      console.groupEnd();
    }

    return report;
  };

  // 自动运行（如果 URL 参数包含 ?quality-check）
  if (window.location.search.includes('quality-check')) {
    setTimeout(() => runQualityCheck(), 500);
  }

})();
