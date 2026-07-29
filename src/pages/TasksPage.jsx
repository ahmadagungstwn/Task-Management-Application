import { useState } from 'react'
import { Modal } from '../components/Modal'

export function TasksPage({ metrics, columns }) {
  const [search, setSearch] = useState('')
  const [selectedTask, setSelectedTask] = useState(null)

  return (
    <div className="page-stack">
      <section className="hero-grid section-reveal">
        <article className="hero-panel hero-panel--wide">
          <span className="pill pill-teal">Execution View</span>
          <h3>Move work across the board with fewer blockers and clearer ownership.</h3>
          <p>
            Organize tasks into Kanban swimlanes (Todo, In Progress, Review, Done). Click any card for detailed specs and owner notes.
          </p>
          <div className="hero-footer">
            <div>
              <span>Actionable Today</span>
              <strong>14 tasks need action before sprint end</strong>
            </div>
            <div className="hero-kicker">39</div>
          </div>
        </article>

        <article className="hero-panel hero-panel--aside">
          <div className="panel-header">
            <div>
              <span>Attention Queue</span>
              <h4>8 near due date</h4>
            </div>
            <span className="pill pill-rose">Urgent</span>
          </div>
          <div className="progress-inline">
            <div className="progress-meta">
              <span>Review queue saturation</span>
              <strong>16 tasks</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill accent-amber" style={{ width: '66%' }} />
            </div>
          </div>
        </article>
      </section>

      <section
        className="panel section-reveal delay-1"
        style={{ padding: '14px 20px', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, maxWidth: '400px' }}>
          <input
            type="text"
            placeholder="Search tasks by title or assignee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface-elevated)',
              color: 'var(--text-primary)',
              fontSize: '0.85rem',
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {metrics.map((item) => (
            <div
              key={item.label}
              className={`pill pill-${item.accent}`}
              style={{ fontSize: '0.75rem', padding: '6px 12px' }}
            >
              {item.label}: <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="kanban-grid section-reveal delay-2">
        {columns.map((column) => {
          const filteredTasks = column.tasks.filter(
            (t) =>
              t.title.toLowerCase().includes(search.toLowerCase()) ||
              t.meta.toLowerCase().includes(search.toLowerCase())
          )

          return (
            <article key={column.title} className="kanban-column">
              <div className="kanban-header">
                <h4>{column.title}</h4>
                <span className={`pill pill-${column.accent}`}>{column.count}</span>
              </div>

              <div className="kanban-stack">
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task) => (
                    <div
                      key={task.title}
                      className="kanban-card"
                      onClick={() => setSelectedTask({ ...task, columnTitle: column.title })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') setSelectedTask({ ...task, columnTitle: column.title })
                      }}
                    >
                      <strong>{task.title}</strong>
                      <p>{task.meta}</p>
                      <div className="kanban-meta">
                        <span className={`status-text accent-${column.accent}`}>{task.note}</span>
                        <span>{task.due}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                    No tasks found
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </section>

      <Modal
        isOpen={Boolean(selectedTask)}
        onClose={() => setSelectedTask(null)}
        title={selectedTask?.title || 'Task Details'}
      >
        {selectedTask ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <span className={`pill pill-${selectedTask.accent || 'teal'}`} style={{ marginBottom: '8px' }}>
                Column: {selectedTask.columnTitle}
              </span>
              <p style={{ color: 'var(--text-secondary)', margin: '8px 0 0', fontSize: '0.9rem' }}>
                Assignment: <strong>{selectedTask.meta}</strong>
              </p>
            </div>
            <div style={{ padding: '12px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface-elevated)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                Current Note / Status
              </span>
              <strong style={{ fontSize: '0.9rem' }}>{selectedTask.note}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
              <span>Target Due Date:</span>
              <strong style={{ color: 'var(--text-primary)' }}>{selectedTask.due}</strong>
            </div>
            <div className="modal-actions">
              <button type="button" className="ghost-button" onClick={() => setSelectedTask(null)}>
                Close
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
