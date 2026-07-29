import { useState } from 'react'

function getProjectAccent(status) {
  if (status === 'On track') return 'green'
  if (status === 'Watch') return 'amber'
  if (status === 'At risk') return 'rose'
  if (status === 'Final QA') return 'cyan'
  if (status === 'Planning') return 'slate'
  return 'teal'
}

export function ProjectsPage({ metrics, projects, milestones, resourceMix, status }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.owner.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="page-stack">
      <section className="hero-grid section-reveal">
        <article className="hero-panel hero-panel--wide">
          <span className="pill pill-cyan">Project Control</span>
          <h3>Keep active initiatives aligned, staffed, and on schedule.</h3>
          <p>
            Monitor cross-functional roadmaps, milestones, and deliverable commitments across engineering, product, and design.
          </p>
          <div className="hero-footer">
            <div>
              <span>Quarterly Throughput</span>
              <strong>6 launches scheduled this quarter</strong>
            </div>
            <div className="hero-kicker">78%</div>
          </div>
        </article>

        <article className="hero-panel hero-panel--aside">
          <div className="panel-header">
            <div>
              <span>{status.label}</span>
              <h4>{status.value}</h4>
            </div>
            <span className="pill pill-amber">{status.pill}</span>
          </div>
          <div className="progress-inline">
            <div className="progress-meta">
              <span>Resourcing coverage</span>
              <strong>{status.percent}%</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill accent-green" style={{ width: `${status.percent}%` }} />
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
            <div className="panel-header" style={{ flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span>Project List</span>
                <h4>Priority Portfolio</h4>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="Filter projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface-elevated)',
                    color: 'var(--text-primary)',
                    fontSize: '0.8rem',
                  }}
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface-elevated)',
                    color: 'var(--text-primary)',
                    fontSize: '0.8rem',
                  }}
                >
                  <option value="All">All Statuses</option>
                  <option value="On track">On track</option>
                  <option value="Watch">Watch</option>
                  <option value="At risk">At risk</option>
                  <option value="Final QA">Final QA</option>
                  <option value="Planning">Planning</option>
                </select>
              </div>
            </div>

            <div className="table-head table-head--projects">
              <span>Project</span>
              <span>Owner</span>
              <span>Progress</span>
              <span>Status</span>
              <span>Tasks</span>
              <span>Deadline</span>
            </div>

            <div className="table-body">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => (
                  <div key={project.name} className="table-row table-row--projects">
                    <strong>{project.name}</strong>
                    <span>{project.owner}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div className="progress-track progress-track--thin" style={{ flex: 1 }}>
                        <div
                          className={`progress-fill accent-${getProjectAccent(project.status)}`}
                          style={{ width: project.progress }}
                        />
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{project.progress}</span>
                    </div>
                    <span className={`table-badge pill-${getProjectAccent(project.status)}`}>
                      {project.status}
                    </span>
                    <span>{project.tasks} tasks</span>
                    <span style={{ color: 'var(--text-tertiary)' }}>{project.deadline}</span>
                  </div>
                ))
              ) : (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-tertiary)' }}>
                  No projects found for current criteria.
                </div>
              )}
            </div>
          </article>
        </div>

        <aside className="content-side">
          <article className="panel">
            <div className="panel-header">
              <div>
                <span>Milestones</span>
                <h4>Next key dates</h4>
              </div>
              <span className="pill pill-amber">4 soon</span>
            </div>

            <div className="milestone-list">
              {milestones.map((item) => (
                <div key={item.title} className="milestone-item">
                  <div className={`milestone-dot accent-${item.accent}`} />
                  <div className="milestone-copy">
                    <strong>{item.title}</strong>
                    <span className="milestone-meta">Upcoming milestone</span>
                  </div>
                  <span className={`milestone-date status-text accent-${item.accent}`}>{item.when}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <span>Resource Mix</span>
                <h4>Staffing and budget pulse</h4>
              </div>
            </div>
            <div className="load-grid">
              {resourceMix.map((item) => (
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
