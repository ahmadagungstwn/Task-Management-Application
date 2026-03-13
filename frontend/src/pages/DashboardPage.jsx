import TextType from '../components/TextType'

function getPriorityAccent(priority) {
  if (priority === 'High') return 'rose'
  if (priority === 'Medium') return 'amber'
  if (priority === 'Low') return 'teal'
  return 'slate'
}

function getTaskStatusAccent(status) {
  if (status === 'Review') return 'rose'
  if (status === 'In Prog.') return 'amber'
  if (status === 'Done') return 'green'
  return 'slate'
}

function MetricCard({ item }) {
  return (
    <article className={`metric-card accent-${item.accent}`}>
      <span>{item.label}</span>
      <strong>{item.value}</strong>
      <p>{item.note}</p>
    </article>
  )
}

export function DashboardPage({
  metrics,
  projects,
  recentTasks,
  statusStats,
  deadlines,
  teamLoad,
}) {
  return (
    <div className="page-stack">
      <section className="hero-grid section-reveal">
        <article className="hero-panel hero-panel--wide">
          <div className="hero-badges">
            <span className="pill pill-teal">Live Overview</span>
            <span className="pill pill-amber">3 teams active</span>
          </div>
          <TextType
            as="h3"
            className="hero-typing"
            text={[
              'Track projects, team load, and task progress in one place.',
              'See deadlines, ownership, and momentum at a glance.',
            ]}
            typingSpeed={75}
            pauseDuration={1500}
            deletingSpeed={50}
            showCursor
            cursorCharacter="_"
            variableSpeedEnabled={false}
            cursorBlinkDuration={0.5}
          />
          <p>
            This week is trending ahead of schedule, but review bandwidth and two release
            deadlines still need attention.
          </p>
          <div className="hero-footer">
            <div>
              <span>Momentum</span>
              <strong>82% of sprint targets on track</strong>
            </div>
            <div className="hero-kicker">+12%</div>
          </div>
        </article>

        <article className="hero-panel hero-panel--aside">
          <div className="panel-header">
            <div>
              <span>Release Risk</span>
              <h4>Medium</h4>
            </div>
            <span className="pill pill-rose">2 blockers</span>
          </div>

          <div className="progress-inline">
            <div className="progress-meta">
              <span>Critical path stability</span>
              <strong>71%</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill accent-cyan" style={{ width: '71%' }} />
            </div>
          </div>

          <p className="muted-copy">
            Frontend polish is complete, while API migration and QA review remain the highest-
            impact dependencies.
          </p>
        </article>
      </section>

      <section className="metrics-row section-reveal delay-1">
        {metrics.map((item) => (
          <MetricCard key={item.label} item={item} />
        ))}
      </section>

      <section className="content-grid section-reveal delay-2">
        <div className="content-main">
          <article className="panel panel-large">
            <div className="panel-header">
              <div>
                <span>Task Distribution</span>
                <h4>Progress by status</h4>
              </div>
              <span className="pill pill-teal">146 tasks</span>
            </div>

            <div className="progress-block">
              <div className="progress-meta">
                <span>Sprint pipeline</span>
                <strong>100%</strong>
              </div>
              <div className="stacked-track">
                {statusStats.map((item) => (
                  <div
                    key={item.label}
                    className={`stacked-segment accent-${item.accent}`}
                    style={{ width: `${item.percent}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="mini-stat-grid">
              {statusStats.map((item) => (
                <div key={item.label} className="mini-stat-card">
                  <div className="mini-stat-header">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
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

          <article className="panel">
            <div className="panel-header">
              <div>
                <span>Recent Tasks</span>
                <h4>Work moving this week</h4>
              </div>
              <span className="pill pill-dark">Updated 18 min ago</span>
            </div>

            <div className="table-head">
              <span>Task</span>
              <span>Owner</span>
              <span>Priority</span>
              <span>Status</span>
              <span>Due</span>
            </div>

            <div className="table-body">
              {recentTasks.map((task) => (
                <div key={task.task} className="table-row">
                  <span>{task.task}</span>
                  <span>{task.owner}</span>
                  <span className={`table-badge accent-${getPriorityAccent(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span className={`table-badge accent-${getTaskStatusAccent(task.status)}`}>
                    {task.status}
                  </span>
                  <span>{task.due}</span>
                </div>
              ))}
            </div>
          </article>
        </div>

        <aside className="content-side">
          <article className="panel">
            <div className="panel-header">
              <div>
                <span>Project Health</span>
                <h4>Active delivery lanes</h4>
              </div>
              <span className="pill pill-green">4 stable</span>
            </div>

            <div className="project-list">
              {projects.map((project) => (
                <div key={project.name} className="project-row">
                  <div className="project-topline">
                    <strong>{project.name}</strong>
                    <span className={`status-text accent-${project.accent}`}>{project.status}</span>
                  </div>
                  <div className="progress-track progress-track--thin">
                    <div
                      className={`progress-fill accent-${project.accent}`}
                      style={{ width: `${project.percent}%` }}
                    />
                  </div>
                  <div className="project-meta">
                    <span>{project.percent}% complete</span>
                    <span>{project.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel panel-compact">
            <div className="panel-header">
              <div>
                <span>Upcoming Deadlines</span>
                <h4>Urgent this week</h4>
              </div>
              <span className="pill pill-amber">3 soon</span>
            </div>
            <div className="deadline-row">
              {deadlines.map((item) => (
                <div key={item.title}>
                  <strong>{item.title}</strong>
                  <span className={`status-text accent-${item.accent}`}>{item.when}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel panel-compact">
            <div className="panel-header">
              <div>
                <span>Team Workload</span>
                <h4>Capacity snapshot</h4>
              </div>
              <span className="pill pill-cyan">18 members</span>
            </div>
            <div className="load-grid">
              {teamLoad.slice(0, 4).map((item) => (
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
