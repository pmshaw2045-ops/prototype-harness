/*
 * AGENT: 列表页模板 — 替换为实际的数据列表页面。
 */
export default function List() {
  const data = [
    { id: '#001', name: '示例项目 A', status: '进行中', date: '2026-07-23' },
    { id: '#002', name: '示例项目 B', status: '已完成', date: '2026-07-22' },
    { id: '#003', name: '示例项目 C', status: '待审核', date: '2026-07-21' },
  ]
  const statusClass = {
    '进行中': 'bg-blue-50 text-blue-700',
    '已完成': 'bg-green-50 text-green-700',
    '待审核': 'bg-yellow-50 text-yellow-700',
  }
  return (
    <div className="p-lg">
      <div className="flex items-center justify-between mb-md">
        <h1 className="text-xl font-bold text-text-primary">列表</h1>
        <button className="bg-primary text-white px-md py-sm rounded-md text-sm font-semibold hover:bg-primary-hover transition-interactive duration-interactive">
          + 新建
        </button>
      </div>
      <div className="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-primary-light border-b border-border">
              {['编号', '名称', '状态', '日期'].map(h => (
                <th key={h} className="text-left px-md py-sm font-semibold text-text-secondary text-xs uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map(r => (
              <tr key={r.id} className="border-b border-border-light hover:bg-primary-light transition-interactive duration-interactive">
                <td className="px-md py-sm font-medium text-primary">{r.id}</td>
                <td className="px-md py-sm text-text-primary">{r.name}</td>
                <td className="px-md py-sm">
                  <span className={`text-xs px-sm py-0.5 rounded-full font-semibold ${statusClass[r.status]}`}>{r.status}</span>
                </td>
                <td className="px-md py-sm text-text-secondary">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-between items-center px-md py-sm border-t border-border text-xs text-text-secondary">
          <span>共 3 条</span>
          <div className="flex gap-1">
            <button className="px-sm py-1 border border-border rounded" disabled>«</button>
            <button className="px-sm py-1 bg-primary text-white border-primary rounded">1</button>
            <button className="px-sm py-1 border border-border rounded">»</button>
          </div>
        </div>
      </div>
    </div>
  )
}
