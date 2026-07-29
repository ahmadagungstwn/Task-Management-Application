import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export function LoginPage({ highlights = [] }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('alicia@worklane.app')
  const [password, setPassword] = useState('supersecret')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setErrorMessage('')

    if (!email || !password) {
      setErrorMessage('Please enter both email and password.')
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      navigate('/dashboard')
    }, 600)
  }

  return (
    <div className="login-shell page-stack page-stack--login">
      <section className="login-story section-reveal">
        <div className="login-brand">
          <div className="brand-mark">WL</div>
          <div>
            <h1>WorkLane</h1>
            <p>Project orchestration</p>
          </div>
        </div>

        <div className="login-copy">
          <span className="pill pill-teal">Workspace Access</span>
          <h2>Run projects with clarity, not chaos.</h2>
          <p>
            Coordinate tasks, people, and deadlines from one calm control center built for
            modern software teams.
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
          <p>Use your team credentials to log into WorkLane.</p>
        </div>

        {errorMessage ? (
          <div className="pill pill-rose" style={{ width: '100%', justifyContent: 'center' }}>
            {errorMessage}
          </div>
        ) : null}

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            <span>Email address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@worklane.app"
            />
          </label>
          <label>
            <span>Password</span>
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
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

          <button className="cta-button cta-button--full" type="submit" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>

          <div className="divider">
            <span />
            <em>or continue with</em>
            <span />
          </div>

          <div className="social-row">
            <button type="button" className="ghost-button" onClick={() => navigate('/dashboard')}>
              Google
            </button>
            <button type="button" className="ghost-button" onClick={() => navigate('/dashboard')}>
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
