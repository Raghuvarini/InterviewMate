import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Register.css'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        'https://interviewmate-00d0.onrender.com/api/users/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            password
          })
        }
      )

      const result = await response.text()

      if (!response.ok) {
        throw new Error(result || 'Registration failed')
      }

      setMessage('Account created successfully! Redirecting to login...')

      setTimeout(() => {
        navigate('/login')
      }, 1500)

    } catch (error) {
      setMessage(error.message || 'Something went wrong')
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
          <span className="section-label">START YOUR JOURNEY</span>

          <h1>
            Build skills.
            <br />
            Build confidence.
            <br />
            <span>Get interview-ready.</span>
          </h1>

          <p>
            Create your account and start practising
            with AI-powered interview preparation.
          </p>

          <div className="auth-highlight">
            <span>✦</span>
            <div>
              <strong>Your future starts today.</strong>
              <small>Learn, practise, and grow with confidence.</small>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <div className="auth-card-icon">✦</div>
            <h2>Create your account</h2>
            <p>Join InterviewMate and begin your journey.</p>
          </div>

          <form className="auth-form" onSubmit={handleRegister}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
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
              {loading ? 'Creating Account...' : 'Create Account'}
              <span>→</span>
            </button>
          </form>

          <div className="auth-divider">
            <span>YOUR JOURNEY STARTS HERE</span>
          </div>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </p>
        </div>
      </div>

      <p className="auth-footer">
        © 2026 InterviewMate · Practice with purpose. Perform with confidence.
      </p>
    </div>
  )
}

export default Register
