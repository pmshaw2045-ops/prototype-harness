/*
 * AGENT: 首页模板 — 替换为实际 Dashboard/Overview 页面。
 * 使用 Tailwind token：bg-surface, text-primary, border-border 等。
 */
export default function Home() {
  return (
    <div className="p-lg">
      <h1 className="text-xl font-bold text-text-primary mb-sm">Dashboard</h1>
      <p className="text-sm text-text-secondary mb-md">欢迎使用 Prototype Harness React 脚手架。</p>

      {/* KPI 示例 */}
      <div className="grid grid-cols-4 gap-md mb-lg">
        {[{ label: '总用户', value: '1,284', sub: '↑12 本月' },
          { label: '活跃', value: '876', sub: '↑3.2%' },
          { label: '待处理', value: '312', sub: '48 项超时' },
          { label: '转化率', value: '4.8%', sub: '↑0.3pp' },
        ].map((k, i) => (
          <div key={i} className="bg-surface border border-border rounded-lg p-md shadow-sm">
            <div className="text-xs text-text-secondary mb-xs">{k.label}</div>
            <div className="text-2xl font-bold text-text-primary">{k.value}</div>
            <div className="text-xs text-text-secondary mt-xs">{k.sub}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
