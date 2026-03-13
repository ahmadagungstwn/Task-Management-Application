import { Link } from 'react-router-dom'
import { ThemeToggle } from '../components/ThemeToggle'

export function LoginPage({ highlights, isLightMode, onToggleTheme }) {
  return (
    <div className="login-shell page-stack page-stack--login">
      <section className="login-story section-reveal">
        <div className="login-theme-bar">
          <ThemeToggle checked={isLightMode} onChange={onToggleTheme} className="theme-toggle" />
        </div>
        <div className="login-brand">
          <div className="brand-mark">TM</div>
          <div>
            <h1>Task Flow</h1>
            <p>Project orchestration</p>
          </div>
        </div>

        <div className="login-copy">
          <span className="pill pill-teal">Welcome back</span>
          <h2>Run projects with clarity, not chaos.</h2>
          <p>
            Coordinate tasks, people, and deadlines from one calm control center built for
            modern teams.
          </p>
        </div>

        <div className="login-metrics">
          <article className="metric-card accent-cyan">
            <span>Live delivery</span>
            <strong>82%</strong>
            <p>Sprint completion trend</p>
          </article>
          <article className="metric-card accent-teal">
            <span>Teams active</span>
            <strong>18</strong>
            <p>Across product, design, QA</p>
          </article>
        </div>

        <div className="login-highlight-list">
          {highlights.map((item) => (
            <article key={item.number} className="login-highlight">
              <span className={`nav-number accent-${item.accent}`}>{item.number}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="login-card section-reveal delay-1">
        <div className="login-card-copy">
          <span>Sign in</span>
          <h3>Access your workspace</h3>
          <p>Use your team account to continue managing projects and tasks.</p>
        </div>

        <form className="login-form">
          <label>
            <span>Email address</span>
            <input type="email" defaultValue="alicia@taskflow.app" />
          </label>
          <label>
            <span>Password</span>
            <div className="password-field">
              <input type="password" defaultValue="supersecret" />
              <button type="button">Show</button>
            </div>
          </label>

          <div className="login-row">
            <label className="checkbox-row">
              <input type="checkbox" defaultChecked />
              <span>Keep me signed in</span>
            </label>
            <button type="button" className="link-button">
              Forgot password?
            </button>
          </div>

          <button className="cta-button cta-button--full" type="submit">
            Sign In
          </button>

          <div className="divider">
            <span />
            <em>or continue with</em>
            <span />
          </div>

          <div className="social-row">
            <button type="button" className="ghost-button">
              Google
            </button>
            <button type="button" className="ghost-button">
              Microsoft
            </button>
          </div>

          <p className="login-footer">
            Need an account? <Link to="/dashboard">Contact your admin</Link>
          </p>
        </form>
      </section>
    </div>
  )
}
