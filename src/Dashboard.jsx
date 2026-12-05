
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  const [userName, setUserName] = useState('User')
  const [totalEvaluations, setTotalEvaluations] = useState(0)
  const [averageScore, setAverageScore] = useState(0)
  const [questionsPractised, setQuestionsPractised] = useState(0)
  const [mockInterviewCount, setMockInterviewCount] = useState(
    Number(localStorage.getItem('mockInterviewCount') || 0)
  )

  // Fetch logged-in user details
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          'https://interviewmate-00d0.onrender.com/api/users/me',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to fetch user details')
        }

        const data = await response.json()
        setUserName(data.name || 'User')
      } catch (error) {
        console.error(error)
      }
    }

    fetchUserDetails()
  }, [])

  // Fetch AI evaluation summary
  useEffect(() => {
    const fetchEvaluationSummary = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          'https://interviewmate-00d0.onrender.com/api/evaluation/summary',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to fetch evaluation summary')
        }

        const data = await response.json()

        setTotalEvaluations(data.totalEvaluations || 0)
        setAverageScore(data.averageScore || 0)
      } catch (error) {
        console.error(error)
      }
    }

    fetchEvaluationSummary()
  }, [])

  // Fetch questions practised count
  useEffect(() => {
    const fetchQuestionsPractised = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          'https://interviewmate-00d0.onrender.com/api/questions/count',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to fetch questions count')
        }

        const data = await response.json()

        setQuestionsPractised(data.questionsPractised || 0)
      } catch (error) {
        console.error(error)
      }
    }

    fetchQuestionsPractised()
  }, [])

  // Refresh mock interview count when Dashboard opens
  useEffect(() => {
    setMockInterviewCount(
      Number(localStorage.getItem('mockInterviewCount') || 0)
    )
  }, [])

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">

        <Link to="/" className="dashboard-brand">
          <span className="brand-icon">✦</span>
          InterviewMate
        </Link>

        <Link to="/history" className="history-link">
          Evaluation History →
        </Link>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">

          <a href="#overview" className="sidebar-link active">
            <span>▦</span> Dashboard
          </a>

          <Link to="/practice" className="sidebar-link">
            <span>✎</span> Practice Questions
          </Link>

          <Link to="/mock-interview" className="sidebar-link">
            <span>◉</span> Mock Interview
          </Link>

          <a href="#progress" className="sidebar-link">
            <span>▥</span> My Progress
          </a>

        </nav>

        <div className="sidebar-bottom">

          <div className="sidebar-help">
            <span>✦</span>
            <strong>Need a little help?</strong>
            <p>Keep practising. Every step counts!</p>
          </div>

          <Link to="/" className="sidebar-logout">
            <span>↪</span> Back to Home
          </Link>

        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main" id="overview">

        {/* Topbar */}
        <header className="dashboard-topbar">

          <div>
            <p className="dashboard-date">
              YOUR PERSONAL LEARNING SPACE
            </p>
            <h2>Dashboard</h2>
          </div>

          <div className="dashboard-profile">
            <div className="profile-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{userName}</strong>
              <small>Candidate</small>
            </div>
          </div>

        </header>

        {/* Welcome Section */}
        <section className="dashboard-welcome">

          <div>
            <span className="welcome-tag">
              ✦ YOUR JOURNEY CONTINUES
            </span>

            <h1>Welcome back, {userName}!</h1>

            <p>
              Ready to improve your skills and become interview-ready?
              Let's make today count.
            </p>

            <Link to="/practice" className="welcome-button">
              Start Practising <span>→</span>
            </Link>
          </div>

          <div className="welcome-art">

            <div className="art-circle">
              <span>✦</span>
            </div>

            <div className="art-caption">
              <strong>Practice. Improve. Succeed.</strong>
              <small>Your next opportunity starts here.</small>
            </div>

          </div>
        </section>

        {/* Statistics */}
        <section className="dashboard-stats" id="progress">

          <div className="stat-card">
            <div className="stat-icon purple">✎</div>
            <p>Questions Practised</p>
            <h2>{questionsPractised}</h2>
            <small>Questions answered</small>
          </div>

          <Link
            to="/mock-interview"
            className="stat-card"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="stat-icon blue">◉</div>
            <p>Mock Interviews</p>
            <h2>{mockInterviewCount}</h2>
            <small>Start a practice interview</small>
          </Link>

          <div className="stat-card">
            <div className="stat-icon lavender">✧</div>
            <p>AI Evaluations</p>
            <h2>{totalEvaluations}</h2>
            <small>
              Average score: {Number(averageScore).toFixed(1)}/10
            </small>
          </div>

        </section>

        {/* Practice Section */}
        <section className="practice-section" id="practice">

          <div className="dashboard-section-heading">

            <div>
              <span className="section-label">
                LEVEL UP YOUR SKILLS
              </span>

              <h2>Choose your practice</h2>
              <p>Select an area and start improving.</p>
            </div>

          </div>

          <div className="practice-grid">

            <div className="practice-card">
              <div className="practice-icon">⌨</div>

              <span className="practice-category">
                TECHNICAL
              </span>

              <h3>Technical Practice</h3>

              <p>
                Strengthen your programming knowledge
                and prepare for technical questions.
              </p>

              <Link to="/practice" className="practice-link">
                Explore Questions <span>→</span>
              </Link>
            </div>

            <div className="practice-card">
              <div className="practice-icon">♙</div>

              <span className="practice-category">
                PERSONALITY
              </span>

              <h3>HR Interview</h3>

              <p>
                Practise common HR questions and
                build confidence in your communication.
              </p>

              <Link to="/practice" className="practice-link">
                Start HR Practice <span>→</span>
              </Link>
            </div>

            <div className="practice-card">
              <div className="practice-icon">⌘</div>

              <span className="practice-category">
                CHALLENGE
              </span>

              <h3>Coding Practice</h3>

              <p>
                Improve your problem-solving skills
                with coding questions and challenges.
              </p>

              <Link to="/practice" className="practice-link">
                Solve Questions <span>→</span>
              </Link>
            </div>

          </div>
        </section>

        {/* Mock Interview Banner */}
        <section className="mock-banner" id="mock-interview">

          <div>
            <span className="section-label">
              SIMULATE THE REAL EXPERIENCE
            </span>

            <h2>Are you ready for a real interview?</h2>

            <p>
              Experience a mock interview and discover
              where you can improve.
            </p>
          </div>

          <Link to="/mock-interview" className="mock-button">
            Start Mock Interview <span>→</span>
          </Link>

        </section>

        <footer className="dashboard-footer">
          © 2026 InterviewMate · Practice with purpose. Perform with confidence.
        </footer>

      </main>
    </div>
  )
}

export default Dashboard
