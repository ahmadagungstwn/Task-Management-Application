function getProjectAccent(status) {
  if (status === 'On track') return 'green'
  if (status === 'Watch') return 'amber'
  if (status === 'At risk') return 'rose'
  if (status === 'Final QA') return 'cyan'
  if (status === 'Planning') return 'slate'
  return 'teal'
}

export function ProjectsPage({ metrics, projects, milestones, resourceMix, status }) {
  return (
    <div className="page-stack">
      <section className="hero-grid section-reveal">
        <article className="hero-panel hero-panel--wide">
          <span className="pill pill-cyan">Project Control</span>
          <h3>Keep active initiatives aligned, staffed, and on schedule.</h3>
          <div className="hero-footer">
            <div>
              <span>Throughput</span>
              <strong>6 launches this quarter</strong>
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
            <div className="panel-header">
              <div>
                <span>Project List</span>
                <h4>Priority portfolio</h4>
              </div>
              <span className="pill pill-dark">Sorted by deadline</span>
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
              {projects.map((project) => (
                <div key={project.name} className="table-row table-row--projects">
                  <span>{project.name}</span>
                  <span>{project.owner}</span>
                  <span className={`table-badge table-badge--progress accent-${getProjectAccent(project.status)}`}>
                    {project.progress}
                  </span>
                  <span className={`table-badge accent-${getProjectAccent(project.status)}`}>
                    {project.status}
                  </span>
                  <span>{project.tasks}</span>
                  <span>{project.deadline}</span>
                </div>
              ))}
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
                  <span className={`milestone-date accent-${item.accent}`}>{item.when}</span>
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
