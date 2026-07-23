/*
 * AGENT: 导航组件模板
 * 根据 Checkpoint 1 选定的布局方向（侧边栏/顶部导航）替换此组件。
 * 当前版本为顶部导航，Agent 可替换为侧边栏版本。
 */
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: '首页' },
  { to: '/list', label: '列表' },
  { to: '/detail', label: '详情' },
]

export default function Nav() {
  return (
    <nav className="bg-surface border-b border-border h-14 flex items-center px-lg gap-6 flex-shrink-0">
      <span className="font-bold text-base text-primary">Prototype</span>
      {links.map(l => (
        <NavLink
          key={l.to}
          to={l.to}
          end={l.to === '/'}
          className={({ isActive }) =>
            `text-sm font-medium transition-interactive duration-interactive ${
              isActive ? 'text-primary border-b-2 border-primary pb-3.5 -mb-3.5' : 'text-text-secondary hover:text-text-primary'
            }`
          }
        >
          {l.label}
        </NavLink>
      ))}
    </nav>
  )
}
