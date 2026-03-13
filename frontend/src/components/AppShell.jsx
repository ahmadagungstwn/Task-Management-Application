import { Link, NavLink } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'

function Sidebar({ navItems, activeKey }) {
  return (
    <aside className="sidebar">
      <div className="brand-block">
        <Link className="brand" to="/dashboard">
          <div className="brand-mark">TM</div>
          <div>
            <h1>Task Flow</h1>
            <p>Command Center</p>
          </div>
        </Link>

        <div className="workspace-badge">
          <div>
            <span>Workspace</span>
            <strong>Product Sprint Alpha</strong>
          </div>
          <em>Live</em>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.key}
            className={`nav-item${activeKey === item.key ? ' is-active' : ''}`}
            to={item.to}
          >
            <span className="nav-number">{item.number}</span>
            <span className="nav-copy">
              <strong>{item.label}</strong>
              <small>{item.description}</small>
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="focus-card">
          <span>Focus Today</span>
          <strong>14 tasks need review before Friday</strong>
          <p>Keep the release lane clear by resolving blockers in API migration and QA handoff.</p>
        </div>
        <button className="sidebar-logout" type="button">
          Logout
        </button>
        <div className="sidebar-meta">
          <span>v2.6 Dashboard</span>
          <strong>3 alerts</strong>
        </div>
      </div>
    </aside>
  )
}

function Topbar({ label, title, badge, actionLabel, isLightMode, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="topbar-copy">
        <span>{label}</span>
        <h2>{title}</h2>
      </div>

      <div className="topbar-actions">
        {badge ? <div className="topbar-badge">{badge}</div> : null}
        {actionLabel ? <button className="cta-button">{actionLabel}</button> : null}
        <ThemeToggle checked={isLightMode} onChange={onToggleTheme} className="theme-toggle" />
        <div className="notification-pill">7</div>
        <div className="profile-card">
          <div className="profile-avatar">AN</div>
          <div>
            <strong>Alicia Nguyen</strong>
            <span>Project Manager</span>
          </div>
          <button className="logout-button" type="button">
            OUT
          </button>
        </div>
      </div>
    </header>
  )
}

export function AppShell({
  children,
  navItems,
  activeKey,
  topbarLabel,
  title,
  badge,
  actionLabel,
  isLightMode,
  onToggleTheme,
}) {
  return (
    <div className="app-shell">
      <Sidebar navItems={navItems} activeKey={activeKey} />
      <main className={`main-shell page-shell page-shell--${activeKey}`}>
        <Topbar
          label={topbarLabel}
          title={title}
          badge={badge}
          actionLabel={actionLabel}
          isLightMode={isLightMode}
          onToggleTheme={onToggleTheme}
        />
        {children}
      </main>
    </div>
  )
}
