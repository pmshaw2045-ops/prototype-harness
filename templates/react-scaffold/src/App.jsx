/*
 * AGENT: App 根组件 — 配置 React Router 路由。
 * 根据 Checkpoint 1 选定的布局 + Phase 3 的 DESIGN.md token，
 * 替换此文件为完整的布局结构。
 *
 * 当前为顶部导航布局模板。Agent 可改为侧边栏布局：
 *   <div className="flex h-screen">
 *     <Sidebar />
 *     <main className="flex-1 overflow-y-auto">...</main>
 *   </div>
 */
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import List from './pages/List'
import Detail from './pages/Detail'

export default function App() {
  return (
    <div className="min-h-screen bg-background text-text-primary font-sans text-base flex flex-col">
      <Nav />
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/list" element={<List />} />
          <Route path="/detail/:id?" element={<Detail />} />
          {/* AGENT: 在此添加更多路由 */}
        </Routes>
      </main>
    </div>
  )
}
