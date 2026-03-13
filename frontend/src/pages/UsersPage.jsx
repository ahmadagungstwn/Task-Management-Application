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
  return (
    <div className="page-stack">
      <section className="hero-grid section-reveal">
        <article className="hero-panel hero-panel--wide">
          <span className="pill pill-cyan">People Ops</span>
          <h3>See team capacity, role coverage, and who is carrying the heaviest load.</h3>
          <div className="hero-footer">
            <div>
              <span>Available</span>
              <strong>5 members can take new work</strong>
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
                <h4>Team roster</h4>
              </div>
              <span className="pill pill-dark">Last sync 12 min ago</span>
            </div>

            <div className="table-head table-head--users">
              <span>Name</span>
              <span>Role</span>
              <span>Focus</span>
              <span>Workload</span>
              <span>Status</span>
            </div>

            <div className="table-body">
              {users.map((user) => (
                <div key={user.name} className="table-row table-row--users">
                  <span>{user.name}</span>
                  <span>{user.role}</span>
                  <span>{user.focus}</span>
                  <span className={`table-badge table-badge--progress accent-${getWorkloadAccent(user.workload)}`}>
                    {user.workload}
                  </span>
                  <span className={`table-badge accent-${getUserStatusAccent(user.status)}`}>
                    {user.status}
                  </span>
                </div>
              ))}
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
