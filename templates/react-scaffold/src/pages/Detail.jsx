/*
 * AGENT: 详情页模板 — 替换为实际的数据详情页面。
 */
import { useParams, Link } from 'react-router-dom'

export default function Detail() {
  const { id } = useParams()
  return (
    <div className="p-lg">
      <Link to="/list" className="text-sm text-primary font-semibold hover:underline mb-md inline-block">← 返回列表</Link>
      <h1 className="text-xl font-bold text-text-primary mb-md">详情 {id}</h1>
      <div className="bg-surface border border-border rounded-lg p-md shadow-sm">
        <div className="grid grid-cols-2 gap-md text-sm">
          {[['编号', id || '#001'], ['名称', '示例项目详情'], ['状态', '进行中'], ['创建时间', '2026-07-23']].map(([l, v], i) => (
            <div key={i}>
              <div className="text-xs text-text-secondary mb-1">{l}</div>
              <div className="text-text-primary font-medium">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
