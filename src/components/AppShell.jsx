import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Modal } from './Modal'

function Sidebar({ navItems, activeKey, isOpen, onClose }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/login')
  }

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'is-visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'is-open' : ''}`}>
        <div className="brand-block">
          <Link className="brand" to="/dashboard" onClick={onClose}>
            <div className="brand-mark">WL</div>
            <div>
              <h1>WorkLane</h1>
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
              onClick={onClose}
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
          <button className="sidebar-logout" type="button" onClick={handleLogout}>
            Logout
          </button>
          <div className="sidebar-meta">
            <span>v2.6 Dashboard</span>
            <strong>3 alerts</strong>
          </div>
        </div>
      </aside>
    </>
  )
}

function Topbar({
  label,
  title,
  badge,
  actionLabel,
  onToggleMobileMenu,
  onActionClick,
}) {
  const navigate = useNavigate()

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu-toggle"
          type="button"
          onClick={onToggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>
        <div className="topbar-copy">
          <span>{label}</span>
          <h2>{title}</h2>
        </div>
      </div>

      <div className="topbar-actions">
        {badge ? <div className="topbar-badge">{badge}</div> : null}
        {actionLabel ? (
          <button className="cta-button" type="button" onClick={onActionClick}>
            {actionLabel}
          </button>
        ) : null}
        <div className="notification-pill" title="Notifications">
          7
        </div>
        <div className="profile-card">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">AN</div>
            <span className="profile-status-dot" title="Online" />
          </div>
          <div className="profile-info">
            <strong>Alicia Nguyen</strong>
            <span>Project Manager</span>
          </div>
          <button
            className="logout-button"
            type="button"
            onClick={() => navigate('/login')}
            title="Sign out of WorkLane"
            aria-label="Sign out"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Exit</span>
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
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({ title: '', category: '', owner: '' })

  const handleActionClick = () => {
    setIsModalOpen(true)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    setIsModalOpen(false)
    setFormData({ title: '', category: '', owner: '' })
  }

  return (
    <div className="app-shell">
      <Sidebar
        navItems={navItems}
        activeKey={activeKey}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <main className={`main-shell page-shell page-shell--${activeKey}`}>
        <Topbar
          label={topbarLabel}
          title={title}
          badge={badge}
          actionLabel={actionLabel}
          onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
          onActionClick={handleActionClick}
        />
        {children}
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={actionLabel || 'New Item'}
      >
        <form onSubmit={handleFormSubmit} className="login-form">
          <label>
            <span>Title / Name</span>
            <input
              type="text"
              required
              placeholder="Enter title..."
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </label>
          <label>
            <span>Category / Group</span>
            <input
              type="text"
              placeholder="e.g. Frontend, Sprint Alpha"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            />
          </label>
          <label>
            <span>Owner / Assignee</span>
            <input
              type="text"
              placeholder="e.g. Alicia Nguyen"
              value={formData.owner}
              onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
            />
          </label>
          <div className="modal-actions">
            <button
              type="button"
              className="ghost-button"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="cta-button">
              Save Item
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
