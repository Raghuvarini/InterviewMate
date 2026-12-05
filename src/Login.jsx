import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        'https://interviewmate-00d0.onrender.com/api/users/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      )

      const result = await response.text()

      if (!response.ok) {
        throw new Error(result || 'Invalid email or password')
      }

      let data = result

      try {
        data = JSON.parse(result)
      } catch {
        // Backend returned plain text
      }

      const token =
        typeof data === 'string'
          ? data
          : data.token || data.jwt || data.jwtToken || data.accessToken

      if (!token) {
        throw new Error('Login succeeded, but no JWT token was received.')
      }

      localStorage.setItem('token', token)
      localStorage.setItem(
        'userName',
        data.name || email.split('@')[0]
      )
      localStorage.setItem('userEmail', email)

      setMessage('Login successful! Redirecting...')

      setTimeout(() => {
        navigate('/dashboard')
      }, 1000)

    } catch (error) {
      setMessage(error.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-decoration"></div>

      <Link to="/" className="auth-brand">
        <span className="brand-icon">✦</span>
        InterviewMate
      </Link>

      <div className="auth-layout">
        <div className="auth-info">
          <span className="section-label">WELCOME BACK</span>
          <h1>
            Your next
            <br />
            opportunity
            <br />
            <span>starts here.</span>
          </h1>
          <p>
            Continue your preparation, sharpen your skills,
            and move one step closer to interview confidence.
          </p>

          <div className="auth-highlight">
            <span>✦</span>
            <div>
              <strong>Practice with purpose.</strong>
              <small>Make every answer count.</small>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <div className="auth-card-icon">✦</div>
            <h2>Welcome back!</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form className="auth-form" onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="password-label">
              <label>Password</label>
              <a href="#forgot">Forgot password?</a>
            </div>

            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '◉' : '◎'}
              </button>
            </div>

            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
              <span>→</span>
            </button>
          </form>

          <div className="auth-divider">
            <span>YOUR JOURNEY CONTINUES HERE</span>
          </div>

          <p className="auth-switch">
            New to InterviewMate?
            <Link to="/register"> Create an account</Link>
          </p>
        </div>
      </div>

      <p className="auth-footer">
        © 2026 InterviewMate · Practice with purpose. Perform with confidence.
      </p>
    </div>
  )
}

export default Login
