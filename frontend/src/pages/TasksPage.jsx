export function TasksPage({ metrics, columns }) {
  return (
    <div className="page-stack">
      <section className="hero-grid section-reveal">
        <article className="hero-panel hero-panel--wide">
          <span className="pill pill-teal">Execution View</span>
          <h3>Move work across the board with fewer blockers and clearer ownership.</h3>
          <div className="hero-footer">
            <div>
              <span>Today</span>
              <strong>14 tasks need action</strong>
            </div>
            <div className="hero-kicker">39</div>
          </div>
        </article>

        <article className="hero-panel hero-panel--aside">
          <div className="panel-header">
            <div>
              <span>Attention</span>
              <h4>8 near due</h4>
            </div>
            <span className="pill pill-rose">Urgent</span>
          </div>
          <div className="progress-inline">
            <div className="progress-meta">
              <span>Review queue</span>
              <strong>16 tasks</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill accent-amber" style={{ width: '66%' }} />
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

      <section className="kanban-grid section-reveal delay-2">
        {columns.map((column) => (
          <article key={column.title} className="kanban-column">
            <div className="kanban-header">
              <h4>{column.title}</h4>
              <span className={`pill pill-${column.accent}`}>{column.count}</span>
            </div>

            <div className="kanban-stack">
              {column.tasks.map((task) => (
                <div key={task.title} className="kanban-card">
                  <strong>{task.title}</strong>
                  <p>{task.meta}</p>
                  <div className="kanban-meta">
                    <span className={`status-text accent-${column.accent}`}>{task.note}</span>
                    <span>{task.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
