import { useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './store/auth'
import Sidebar from './components/WorkspaceSidebar'
import Dashboard from './workspace-pages/Dashboard'
import KnowledgeBases from './workspace-pages/KnowledgeBases'
import Chat from './workspace-pages/Chat'
import Documents from './workspace-pages/Documents'
import Analytics from './workspace-pages/Analytics'
import Team from './workspace-pages/Team'
import Settings from './workspace-pages/Settings'
import { WORKSPACE_PATHS, workspacePageFrom, workspacePathFor } from './workspaceRoutes'

export default function WorkspaceShell() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const routerNavigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { return localStorage.getItem('rag-workspace-theme') === 'dark' ? 'dark' : 'light' }
    catch { return 'light' }
  })
  useEffect(() => {
    document.body.dataset.theme = theme
    return () => { delete document.body.dataset.theme }
  }, [theme])
  const page = workspacePageFrom(location.pathname)

  if (!page) {
    return <Navigate to={WORKSPACE_PATHS.dashboard} replace />
  }

  const currentPage = page
  const navigate = (next: string) => routerNavigate(workspacePathFor(next))
  const title = pageTitle(currentPage)
  const toggleTheme = () => setTheme(current => {
    const next = current === 'light' ? 'dark' : 'light'
    try { localStorage.setItem('rag-workspace-theme', next) } catch { /* Storage may be unavailable in private contexts. */ }
    return next
  })

  function renderPage() {
    if (currentPage === 'dashboard') return <Dashboard onNavigate={navigate} />
    if (currentPage === 'kbs' || currentPage === 'kbs/new' || currentPage.startsWith('kbs/')) {
      const kbId = currentPage.startsWith('kbs/') && currentPage !== 'kbs/new' ? currentPage.split('/')[1] : undefined
      return <KnowledgeBases initialKbId={kbId} showNew={currentPage === 'kbs/new'} onNavigate={navigate} />
    }
    if (currentPage === 'chat') return <Chat />
    if (currentPage === 'docs') return <Documents />
    if (currentPage === 'analytics') return <Analytics />
    if (currentPage === 'team') return <Team />
    if (currentPage === 'settings') return <Settings />
    return <Dashboard onNavigate={navigate} />
  }

  return (
    <div className="workspace-shell flex h-screen overflow-hidden" data-theme={theme} style={{ background: 'var(--color-bg)', color: 'var(--color-text)' }}>
      <Sidebar current={currentPage} onNavigate={navigate} collapsed={collapsed} onToggle={() => setCollapsed(value => !value)} username={user?.nickname || user?.username || ''} role={user?.role || 'user'} onLogout={logout} />
      <main className="flex-1 flex flex-col overflow-hidden" style={{ background: 'var(--color-bg)' }}>
        <header className="flex items-center justify-between px-6 py-3 shrink-0" style={{ borderBottom: '1px solid var(--color-border)', background: 'var(--color-surface)', minHeight: 52 }}>
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--color-text-3)' }}>
            <span>知微知识库</span><span aria-hidden="true">›</span><span style={{ color: 'var(--color-text-2)' }}>{title}</span>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={toggleTheme} className="workspace-theme-toggle flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs" aria-label={theme === 'light' ? '切换到暗夜模式' : '切换到白天模式'} title={theme === 'light' ? '切换到暗夜模式' : '切换到白天模式'}>
              {theme === 'light' ? <SunIcon /> : <MoonIcon />}
              <span className="hidden sm:inline">{theme === 'light' ? '白天模式' : '暗夜模式'}</span>
            </button>
            <div className="hidden md:block text-sm" style={{ color: 'var(--color-text-3)' }}>{user?.username}</div>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'var(--color-cyan-dim)', color: 'var(--color-cyan)', border: '1px solid rgba(22,143,128,0.2)' }}>{(user?.nickname || user?.username || 'U').slice(0, 1).toUpperCase()}</div>
          </div>
        </header>
        <div className="flex-1 flex overflow-hidden">{renderPage()}</div>
      </main>
    </div>
  )
}

function SunIcon() {
  return <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
}

function MoonIcon() {
  return <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 14.2A8.5 8.5 0 0 1 9.8 3.2 8.6 8.6 0 1 0 20.8 14.2Z"/></svg>
}

function pageTitle(page: string) {
  if (page === 'dashboard') return '仪表盘'
  if (page.startsWith('kbs')) return '知识库'
  if (page === 'chat') return '智能问答'
  if (page === 'docs') return '文档管理'
  if (page === 'analytics') return '数据分析'
  if (page === 'team') return '团队管理'
  if (page === 'settings') return '设置'
  return ''
}
