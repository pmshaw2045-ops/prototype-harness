/**
 * Prototype Harness — 运行时主题切换器 (Theme Switcher)
 *
 * 允许在原型页面中热切换 2-3 套预定义主题（CSS 变量集）。
 * 开发模式下按 Ctrl+Shift+T 显示/隐藏切换器。
 * 交付时可完全禁用（注释掉 <script> 引用即可）。
 *
 * 用法：
 *   <script src="theme-switcher.js"></script>
 *   <!-- 可选：在原型 HTML 中预定义多套主题 -->
 *   <script>
 *     ThemeSwitcher.register('modern-saas', {
 *       '--c-primary': '#7c3aed',
 *       '--c-bg': '#f8fafc',
 *       // ... 完整 token 集
 *     });
 *     ThemeSwitcher.register('dark-terminal', { ... });
 *     ThemeSwitcher.register('swiss-minimal', { ... });
 *   </script>
 *
 * 也可通过 URL 参数启用: ?theme=1
 *
 * @version 1.0.0
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = '__ph_theme__';

  const themes = {};
  let currentTheme = null;
  let switcherEl = null;
  let visible = false;

  // 检查是否应该开启（URL 参数或 localStorage）
  const urlParams = new URLSearchParams(window.location.search);
  const enabled = urlParams.get('theme') === '1' ||
                  localStorage.getItem('__ph_theme_debug__') === '1';

  // ── 公共 API ─────────────────────────────────────

  window.ThemeSwitcher = {

    /**
     * 注册一套主题
     *
     * @param {string} name - 主题名称
     * @param {object} tokens - CSS 变量键值对 { '--c-primary': '#7c3aed', ... }
     */
    register(name, tokens) {
      themes[name] = tokens;
      if (Object.keys(themes).length === 1) {
        // 第一套主题注册时，记录下来作为 baseline
        currentTheme = name;
        localStorage.setItem(THEME_STORAGE_KEY, name);
      }
    },

    /**
     * 切换到指定主题
     *
     * @param {string} name - 主题名称
     */
    switchTo(name) {
      if (!themes[name]) {
        console.warn('[ThemeSwitcher] 主题未注册: ' + name);
        return;
      }
      const tokens = themes[name];
      const root = document.documentElement;
      Object.entries(tokens).forEach(([key, value]) => {
        root.style.setProperty(key, value);
      });
      currentTheme = name;
      localStorage.setItem(THEME_STORAGE_KEY, name);

      // 更新切换器 UI
      if (switcherEl) {
        const select = switcherEl.querySelector('select');
        if (select) select.value = name;
      }
    },

    /**
     * 获取当前主题名称
     *
     * @returns {string|null}
     */
    getCurrent() {
      return currentTheme;
    },

    /**
     * 获取所有已注册主题名称
     *
     * @returns {string[]}
     */
    list() {
      return Object.keys(themes);
    },

    /**
     * 显示/隐藏切换器 UI
     */
    toggle() {
      if (!switcherEl) return;
      visible = !visible;
      switcherEl.style.display = visible ? 'block' : 'none';
    },

    /**
     * 启用调试模式（显示切换器 + 快捷键）
     */
    enableDebug() {
      localStorage.setItem('__ph_theme_debug__', '1');
      createSwitcherUI();
    },

    /**
     * 禁用调试模式
     */
    disableDebug() {
      localStorage.removeItem('__ph_theme_debug__');
      if (switcherEl) {
        switcherEl.remove();
        switcherEl = null;
      }
    },
  };

  // ── 切换器 UI ────────────────────────────────────

  function createSwitcherUI() {
    if (switcherEl) return;
    if (Object.keys(themes).length < 2) return; // 少于 2 套主题不值得显示

    switcherEl = document.createElement('div');
    switcherEl.id = '__theme_switcher__';
    switcherEl.innerHTML = [
      '<style>',
      '#__theme_switcher__ { position: fixed; top: 10px; right: 10px; z-index: 99999;',
      '  background: rgba(30, 41, 59, 0.92); backdrop-filter: blur(8px);',
      '  border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;',
      '  padding: 8px 10px; font-family: Inter, system-ui, sans-serif;',
      '  font-size: 11px; color: #e2e8f0; display: none; }',
      '#__theme_switcher__ label { font-size: 10px; color: #64748b;',
      '  text-transform: uppercase; letter-spacing: .08em; margin-right: 8px; }',
      '#__theme_switcher__ select { padding: 4px 24px 4px 8px;',
      '  border: 1px solid #334155; border-radius: 4px; font-size: 11px;',
      '  background: #1e293b; color: #e2e8f0; cursor: pointer; outline: none; }',
      '#__theme_switcher__ select:focus { border-color: #7c3aed; }',
      '#__theme_switcher__ .ts-hint { font-size: 9px; color: #475569; margin-left: 6px; }',
      '</style>',
      '<label>🎨 主题</label>',
      '<select onchange="ThemeSwitcher.switchTo(this.value)">',
      Object.keys(themes).map(name =>
        '<option value="' + name + '"' + (name === currentTheme ? ' selected' : '') + '>' + name + '</option>'
      ).join(''),
      '</select>',
      '<span class="ts-hint">Ctrl+Shift+T</span>',
    ].join('\n');

    document.body.appendChild(switcherEl);
    visible = true;
    switcherEl.style.display = 'block';
  }

  // ── 快捷键 ───────────────────────────────────────

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey && e.shiftKey && e.key === 'T') {
      e.preventDefault();
      if (!switcherEl) {
        ThemeSwitcher.enableDebug();
      } else {
        ThemeSwitcher.toggle();
      }
    }
  });

  // ── 恢复上次主题 ─────────────────────────────────

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme && themes[savedTheme]) {
    setTimeout(() => ThemeSwitcher.switchTo(savedTheme), 100);
  }

  // ── 自动初始化 ───────────────────────────────────

  if (enabled) {
    setTimeout(createSwitcherUI, 200);
  }

})();
