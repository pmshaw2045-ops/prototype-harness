/**
 * Prototype Harness — 标准化数据层 (Data Layer)
 *
 * 提供 B 端原型所需的标准 localStorage ORM 操作。
 * Agent 在生成原型时直接引用此文件，无需每次重写 CRUD 逻辑。
 *
 * 用法：
 *   <script src="data-layer.js"></script>
 *   <script>
 *     DataLayer.defineModel('products', { fields: [...], defaults: {...} });
 *     DataLayer.seed('products', [...]);
 *     const result = DataLayer.query('products', { search: '羽绒', page: 1 });
 *   </script>
 *
 * 无外部依赖，纯原生 JS。localStorage 不可用时降级为内存存储。
 *
 * @version 1.0.0
 */

(function () {
  'use strict';

  // ── 内部状态 ──────────────────────────────────────

  const models = {};        // { modelName: { fields, defaults, validators } }
  const memStore = {};      // 内存降级存储 { modelName: [...] }
  let storageAvailable = testStorage();

  function testStorage() {
    try {
      const key = '__dl_test__';
      localStorage.setItem(key, '1');
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }

  function storeKey(name) { return '__dl_' + name; }

  function read(name) {
    if (storageAvailable) {
      try {
        const raw = localStorage.getItem(storeKey(name));
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        console.error('[DataLayer] 读取数据失败:', e);
        return [];
      }
    }
    return memStore[name] || [];
  }

  function write(name, data) {
    if (storageAvailable) {
      try {
        localStorage.setItem(storeKey(name), JSON.stringify(data));
      } catch (e) {
        console.warn('[DataLayer] localStorage 写入失败（可能已满），降级为内存存储');
        storageAvailable = false;
        memStore[name] = data;
      }
    } else {
      memStore[name] = data;
    }
  }

  // ── 公共 API ──────────────────────────────────────

  const DataLayer = {

    /**
     * 定义数据模型
     *
     * @param {string} name - 模型名称（用作 localStorage key）
     * @param {object} schema
     * @param {string[]} schema.fields - 字段列表（第一个字段作为默认搜索字段）
     * @param {object} [schema.defaults] - 默认值
     * @param {object} [schema.validators] - 字段校验函数 { fieldName: (v) => boolean }
     */
    defineModel(name, schema) {
      models[name] = {
        fields: schema.fields || [],
        defaults: schema.defaults || {},
        validators: schema.validators || {},
        searchField: schema.searchField || (schema.fields ? schema.fields[0] : 'name'),
      };
    },

    /**
     * 写入种子数据（仅在数据为空时生效，不覆盖已有数据）
     *
     * @param {string} name - 模型名称
     * @param {object[]} data - 种子数据数组
     */
    seed(name, data) {
      const existing = read(name);
      if (existing.length === 0) {
        write(name, data);
      }
    },

    /**
     * 查询数据
     *
     * @param {string} name - 模型名称
     * @param {object} [options]
     * @param {object} [options.filters] - 精确匹配过滤 { field: value }
     * @param {string} [options.search] - 全文搜索（搜索 searchField）
     * @param {object} [options.sort] - 排序 { field: 'name', order: 'asc'|'desc' }
     * @param {number} [options.page] - 页码（从 1 开始，默认 1）
     * @param {number} [options.pageSize] - 每页条数（默认 10）
     * @returns {{ data: object[], total: number, page: number, pageSize: number }}
     */
    query(name, options) {
      const opts = options || {};
      let data = read(name);

      // 过滤
      if (opts.filters) {
        Object.keys(opts.filters).forEach(key => {
          const val = opts.filters[key];
          if (val != null && val !== '' && val !== undefined) {
            data = data.filter(item => {
              const itemVal = item[key];
              if (itemVal == null) return false;
              return String(itemVal).toLowerCase() === String(val).toLowerCase();
            });
          }
        });
      }

      // 搜索
      if (opts.search && opts.search.trim()) {
        const keyword = opts.search.trim().toLowerCase();
        const model = models[name];
        const searchField = (model && model.searchField) || 'name';
        data = data.filter(item => {
          const val = item[searchField];
          return val != null && String(val).toLowerCase().includes(keyword);
        });
      }

      // 排序
      if (opts.sort && opts.sort.field) {
        const field = opts.sort.field;
        const order = opts.sort.order === 'desc' ? -1 : 1;
        data = [...data].sort((a, b) => {
          const av = a[field];
          const bv = b[field];
          if (typeof av === 'number' && typeof bv === 'number') {
            return (av - bv) * order;
          }
          return String(av || '').localeCompare(String(bv || '')) * order;
        });
      }

      const total = data.length;

      // 分页
      const page = Math.max(1, opts.page || 1);
      const pageSize = Math.max(1, opts.pageSize || 10);
      const start = (page - 1) * pageSize;
      const paged = data.slice(start, start + pageSize);

      return { data: paged, total, page, pageSize };
    },

    /**
     * 创建一条记录
     *
     * @param {string} name - 模型名称
     * @param {object} item - 数据对象（会合并 defaults）
     * @returns {number|string} 新记录的 ID
     */
    create(name, item) {
      const model = models[name];
      const data = read(name);

      // 合并默认值
      const merged = {};
      if (model && model.defaults) {
        Object.assign(merged, model.defaults);
      }
      Object.assign(merged, item);

      // 自动生成 ID（如果未提供）
      if (merged.id == null) {
        merged.id = DataLayer.generateId();
      }

      // 添加时间戳
      merged.createdAt = merged.createdAt || new Date().toISOString();
      merged.updatedAt = new Date().toISOString();

      // 校验
      if (model && model.validators) {
        const errors = [];
        Object.keys(model.validators).forEach(field => {
          const validator = model.validators[field];
          if (typeof validator === 'function' && !validator(merged[field])) {
            errors.push(field);
          }
        });
        if (errors.length > 0) {
          console.warn('[DataLayer] 校验失败，字段: ' + errors.join(', '));
        }
      }

      data.push(merged);
      write(name, data);
      return merged.id;
    },

    /**
     * 更新一条记录
     *
     * @param {string} name - 模型名称
     * @param {number|string} id - 记录 ID
     * @param {object} changes - 要更新的字段
     * @returns {boolean} 是否更新成功
     */
    update(name, id, changes) {
      const data = read(name);
      const idx = data.findIndex(item => item.id === id);
      if (idx === -1) {
        console.warn('[DataLayer] 更新失败：未找到 ID=' + id);
        return false;
      }
      Object.assign(data[idx], changes, { updatedAt: new Date().toISOString() });
      write(name, data);
      return true;
    },

    /**
     * 删除一条记录
     *
     * @param {string} name - 模型名称
     * @param {number|string} id - 记录 ID
     * @returns {boolean} 是否删除成功
     */
    remove(name, id) {
      const data = read(name);
      const idx = data.findIndex(item => item.id === id);
      if (idx === -1) {
        console.warn('[DataLayer] 删除失败：未找到 ID=' + id);
        return false;
      }
      data.splice(idx, 1);
      write(name, data);
      return true;
    },

    /**
     * 批量删除
     *
     * @param {string} name - 模型名称
     * @param {number[]|string[]} ids - ID 数组
     * @returns {number} 实际删除的数量
     */
    removeBatch(name, ids) {
      if (!ids || ids.length === 0) return 0;
      const data = read(name);
      const idSet = new Set(ids);
      const before = data.length;
      const filtered = data.filter(item => !idSet.has(item.id));
      write(name, filtered);
      return before - filtered.length;
    },

    /**
     * 生成唯一 ID
     *
     * @returns {number} 时间戳 + 随机数
     */
    generateId() {
      return Date.now() * 1000 + Math.floor(Math.random() * 1000);
    },

    /**
     * 获取所有数据（不分页、不过滤）
     *
     * @param {string} name - 模型名称
     * @returns {object[]}
     */
    all(name) {
      return read(name);
    },

    /**
     * 获取记录总数
     *
     * @param {string} name - 模型名称
     * @returns {number}
     */
    count(name) {
      return read(name).length;
    },

    /**
     * 清空指定模型的数据
     *
     * @param {string} name - 模型名称
     */
    clear(name) {
      write(name, []);
    },

    /**
     * 清空所有模型数据（调试用）
     */
    clearAll() {
      Object.keys(models).forEach(name => DataLayer.clear(name));
      console.log('[DataLayer] 所有数据已清空');
    },

    /**
     * 检查 localStorage 是否可用
     *
     * @returns {boolean}
     */
    isStorageAvailable() {
      return storageAvailable;
    },
  };

  // ── 导出 ──────────────────────────────────────────

  window.DataLayer = DataLayer;

  // 启用调试模式：URL 参数 ?data-debug=1
  if (typeof window !== 'undefined' && window.location && window.location.search.includes('data-debug')) {
    console.log('[DataLayer] 存储状态: ' + (storageAvailable ? 'localStorage ✓' : '内存模式 (localStorage 不可用)'));
    console.log('[DataLayer] 已注册模型: ' + Object.keys(models).join(', ') || '(无)');
  }

})();
