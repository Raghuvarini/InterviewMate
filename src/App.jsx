import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './Login'
import Register from './Register'
import './App.css'
import Dashboard from './Dashboard'
import Practice from './Practice'
import JavaPractice from './JavaPractice'
import EvaluationHistory from './EvaluationHistory'
import SpringBootPractice from './SpringBootPractice'
import SQLPractice from './SQLPractice'
import DSAPractice from './DSAPractice'
import WebTechnologiesPractice from './WebTechnologiesPractice'
import HRPractice from './HRPractice'
import MockInterview from './MockInterview'
import JavaDifficulty from './JavaDifficulty'
import SpringBootDifficulty from './SpringBootDifficulty'
import SQLDifficulty from './SQLDifficulty'
import DSADifficulty from './DSADifficulty'
import WebTechnologiesDifficulty from './WebTechnologiesDifficulty'
import HRDifficulty from './HRDifficulty'

function Home() {
  return (
    <div className="app">
      <header className="navbar">
        <Link to="/" className="brand">
          <span className="brand-icon">✦</span>
          InterviewMate
        </Link>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="nav-login">Log in</Link>
          <Link to="/register" className="nav-register">
            Get Started <span>↗</span>
          </Link>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              YOUR AI-POWERED INTERVIEW PARTNER
            </div>

            <h1>
              Master Your Skills.
              <br />
              <span>Own Your Interview.</span>
            </h1>

            <p className="hero-description">
              Turn preparation into confidence. Practice real interview
              questions, experience mock interviews, and get personalized
              AI feedback to improve every answer.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="primary-button">
                Start Practicing <span>→</span>
              </Link>

              <a href="#features" className="secondary-button">
                Explore Features <span>↗</span>
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-avatars">
                <span>R</span>
                <span>A</span>
                <span>S</span>
              </div>
              <p>
                <strong>Practice. Improve. Progress.</strong>
                <br />
                Your journey to interview confidence starts here.
              </p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow-orb"></div>

            <div className="dashboard-preview">
              <div className="preview-topbar">
                <div className="preview-brand">
                  <span>✦</span> Your preparation space
                </div>
                <span className="preview-status">● ACTIVE</span>
              </div>

              <div className="preview-welcome">
                <div>
                  <span className="small-label">YOUR DASHBOARD</span>
                  <h3>Welcome back, Learner!</h3>
                  <p>Every practice brings you closer.</p>
                </div>
                <div className="profile-circle">R</div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <span className="stat-icon purple-icon">✧</span>
                  <p>Questions</p>
                  <h2>200<span>+</span></h2>
                  <small>Ready to explore</small>
                </div>

                <div className="stat-card">
                  <span className="stat-icon lavender-icon">◈</span>
                  <p>Practice areas</p>
                  <h2>03</h2>
                  <small>Learn your way</small>
                </div>
              </div>

              <div className="preview-practice">
                <div className="practice-heading">
                  <h4>Practice your skills</h4>
                  <span>Explore →</span>
                </div>

                <div className="practice-row">
                  <div className="practice-symbol">J</div>
                  <div>
                    <strong>Technical Practice</strong>
                    <small>Java, SQL, Spring Boot</small>
                  </div>
                  <span className="row-arrow">↗</span>
                </div>

                <div className="practice-row">
                  <div className="practice-symbol pink-symbol">♡</div>
                  <div>
                    <strong>HR Preparation</strong>
                    <small>Communication and confidence</small>
                  </div>
                  <span className="row-arrow">↗</span>
                </div>

                <div className="practice-row">
                  <div className="practice-symbol blue-symbol">&lt;/&gt;</div>
                  <div>
                    <strong>Coding Challenges</strong>
                    <small>Logic and problem solving</small>
                  </div>
                  <span className="row-arrow">↗</span>
                </div>
              </div>

              <div className="ai-note">
                <span>✦</span>
                <div>
                  <strong>Your AI learning companion</strong>
                  <small>Personalized feedback. Better answers.</small>
                </div>
              </div>
            </div>

            <div className="floating-tag tag-top">
              <span>✦</span> AI Powered
            </div>

            <div className="floating-tag tag-bottom">
              <span>✓</span> Keep improving
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-label">YOUR PREPARATION TOOLKIT</span>
            <h2>Everything you need to feel <span>interview-ready.</span></h2>
            <p>Build strong fundamentals, practice with purpose, and learn from every attempt.</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">⌘</div>
              <h3>Technical Practice</h3>
              <p>Strengthen your programming knowledge with curated technical questions and answers.</p>
              <span className="feature-link">Explore practice →</span>
            </div>

            <div className="feature-card">
              <div className="feature-icon pink-feature">◉</div>
              <h3>Mock Interviews</h3>
              <p>Experience structured Technical, HR, and Coding interview rounds.</p>
              <span className="feature-link">Start a mock interview →</span>
            </div>

            <div className="feature-card">
              <div className="feature-icon blue-feature">✧</div>
              <h3>AI Answer Evaluation</h3>
              <p>Understand your strengths and discover exactly where your answers can improve.</p>
              <span className="feature-link">Discover AI feedback →</span>
            </div>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <span className="section-label">A SIMPLE WAY TO GROW</span>
          <h2>Your journey. <span>Three steps.</span></h2>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">01</span>
              <h3>Choose your practice</h3>
              <p>Select Technical, HR, Coding or a complete mock interview.</p>
            </div>

            <div className="step-card">
              <span className="step-number">02</span>
              <h3>Answer with confidence</h3>
              <p>Attempt questions and complete your interview rounds.</p>
            </div>

            <div className="step-card">
              <span className="step-number">03</span>
              <h3>Learn and improve</h3>
              <p>Review your AI feedback, scores, and improvement suggestions.</p>
            </div>
          </div>

          <div className="bottom-cta">
            <div>
              <span className="section-label">YOUR NEXT CHAPTER STARTS HERE</span>
              <h2>Ready to level up your preparation?</h2>
              <p>Take the first step towards becoming a more confident candidate.</p>
            </div>
            <Link to="/register" className="primary-button">
              Create Your Account →
            </Link>
          </div>
        </section>
      </main>

      <footer className="footer">
        <Link to="/" className="brand">
          <span className="brand-icon">✦</span>
          InterviewMate
        </Link>
        <p>Practice with purpose. Perform with confidence.</p>
        <span>© 2026 InterviewMate</span>
      </footer>
    </div>
  )
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/practice" element={<Practice />} />

        {/* Java */}
        <Route path="/practice/java" element={<JavaDifficulty />} />
        <Route path="/practice/java/:difficulty" element={<JavaPractice />} />

        {/* Spring Boot */}
        <Route path="/practice/springboot" element={<SpringBootDifficulty />} />
        <Route path="/practice/springboot/:difficulty" element={<SpringBootPractice />} />
        <Route
          path="/practice/spring-boot"
          element={<Navigate to="/practice/springboot" replace />}
        />

        {/* SQL */}
        <Route path="/practice/sql" element={<SQLDifficulty />} />
        <Route path="/practice/sql/:difficulty" element={<SQLPractice />} />

        {/* DSA */}
        <Route path="/practice/dsa" element={<DSADifficulty />} />
        <Route path="/practice/dsa/:difficulty" element={<DSAPractice />} />

        {/* Web Technologies */}
        <Route
          path="/practice/web-technologies"
          element={<WebTechnologiesDifficulty />}
        />
        <Route
          path="/practice/web-technologies/:difficulty"
          element={<WebTechnologiesPractice />}
        />

        {/* HR */}
        <Route path="/practice/hr" element={<HRDifficulty />} />
        <Route path="/practice/hr/:difficulty" element={<HRPractice />} />

        {/* Other pages */}
        <Route path="/history" element={<EvaluationHistory />} />
        <Route path="/mock-interview" element={<MockInterview />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
