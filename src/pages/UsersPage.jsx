import { useState } from 'react'

function getWorkloadAccent(workload) {
  const numericLoad = Number.parseInt(workload, 10)

  if (numericLoad >= 85) return 'rose'
  if (numericLoad >= 70) return 'amber'
  if (numericLoad >= 55) return 'cyan'
  return 'green'
}

function getUserStatusAccent(status) {
  if (status === 'Near max') return 'rose'
  if (status === 'Focused') return 'cyan'
  if (status === 'Available') return 'green'
  if (status === 'Open') return 'teal'
  return 'slate'
}

export function UsersPage({ metrics, users, roleMix, topLoad }) {
  const [userSearch, setUserSearch] = useState('')

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.role.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.focus.toLowerCase().includes(userSearch.toLowerCase())
  )

  return (
    <div className="page-stack">
      <section className="hero-grid section-reveal">
        <article className="hero-panel hero-panel--wide">
          <span className="pill pill-cyan">People Operations</span>
          <h3>See team capacity, role coverage, and who is carrying the heaviest load.</h3>
          <p>
            Balance sprint workloads, track available bandwidth, and ensure developers and designers are not over-committed.
          </p>
          <div className="hero-footer">
            <div>
              <span>Available Bandwidth</span>
              <strong>5 team members can take new sprint tasks</strong>
            </div>
            <div className="hero-kicker">18</div>
          </div>
        </article>

        <article className="hero-panel hero-panel--aside">
          <div className="panel-header">
            <div>
              <span>Admin Coverage</span>
              <h4>3 managers</h4>
            </div>
            <span className="pill pill-green">Healthy</span>
          </div>
          <div className="progress-inline">
            <div className="progress-meta">
              <span>Access reviews complete</span>
              <strong>92%</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill accent-green" style={{ width: '92%' }} />
            </div>
          </div>
        </article>
      </section>

      <section className="metrics-row section-reveal delay-1">
        {metrics.map((item) => (
          <article key={item.label} className={`metric-card accent-${item.accent}`}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </article>
        ))}
      </section>

      <section className="content-grid section-reveal delay-2">
        <div className="content-main">
          <article className="panel panel-fill">
            <div className="panel-header">
              <div>
                <span>Directory</span>
                <h4>Team Roster</h4>
              </div>
              <input
                type="text"
                placeholder="Search team roster..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-surface-elevated)',
                  color: 'var(--text-primary)',
                  fontSize: '0.8rem',
                }}
              />
            </div>

            <div className="table-head table-head--users">
              <span>Name</span>
              <span>Role</span>
              <span>Focus</span>
              <span>Workload</span>
              <span>Status</span>
            </div>

            <div className="table-body">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <div key={user.name} className="table-row table-row--users">
                    <strong style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="profile-avatar" style={{ width: '28px', height: '28px', fontSize: '0.7rem' }}>
                        {user.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                      {user.name}
                    </strong>
                    <span>{user.role}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{user.focus}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div className="progress-track progress-track--thin" style={{ width: '60px' }}>
                        <div
                          className={`progress-fill accent-${getWorkloadAccent(user.workload)}`}
                          style={{ width: user.workload }}
                        />
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{user.workload}</span>
                    </div>
                    <span className={`table-badge pill-${getUserStatusAccent(user.status)}`}>
                      {user.status}
                    </span>
                  </div>
                ))
              ) : (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-tertiary)' }}>
                  No team members matching &quot;{userSearch}&quot;
                </div>
              )}
            </div>
          </article>
        </div>

        <aside className="content-side">
          <article className="panel">
            <div className="panel-header">
              <div>
                <span>Role Mix</span>
                <h4>Coverage by role</h4>
              </div>
            </div>

            <div className="role-mix-grid">
              {roleMix.map((item) => (
                <div key={item.label} className="role-mix-card">
                  <strong>{item.label}</strong>
                  <span className={`status-text accent-${item.accent}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <span>Top Load</span>
                <h4>Current workload</h4>
              </div>
              <span className="pill pill-rose">4 high</span>
            </div>
            <div className="load-grid">
              {topLoad.slice(0, 3).map((item) => (
                <div key={item.label} className="load-item">
                  <div className="progress-meta">
                    <span>{item.label}</span>
                    <strong>{item.percent}%</strong>
                  </div>
                  <div className="progress-track progress-track--thin">
                    <div
                      className={`progress-fill accent-${item.accent}`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </aside>
      </section>
    </div>
  )
}
