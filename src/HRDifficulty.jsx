
import { useNavigate } from 'react-router-dom'
import './Practice.css'

function HRDifficulty() {
  const navigate = useNavigate()

  const levels = [
    {
      title: 'Beginner',
      difficulty: 'easy',
      icon: '🌱',
      description: 'Practice self-introduction, strengths and basic HR questions.',
      color: 'easy'
    },
    {
      title: 'Intermediate',
      difficulty: 'medium',
      icon: '⚡',
      description: 'Prepare for teamwork, communication and situational questions.',
      color: 'medium'
    },
    {
      title: 'Advanced',
      difficulty: 'hard',
      icon: '🔥',
      description: 'Challenge yourself with behavioral and difficult interview questions.',
      color: 'hard'
    }
  ]

  return (
    <div className="practice-page">
      <div className="difficulty-heading">
        <span>INTERVIEWMATE / HR INTERVIEW</span>
        <h1>Choose Your HR Interview Level</h1>
        <p>Select a level to improve your interview confidence.</p>
      </div>

      <div className="java-level-grid">
        {levels.map((level) => (
          <div
            className={`java-level-card ${level.color}`}
            key={level.difficulty}
          >
            <div className="java-level-icon">{level.icon}</div>
            <h2>{level.title}</h2>
            <p>{level.description}</p>
            <button
              onClick={() => navigate(`/practice/hr/${level.difficulty}`)}
            >
              Start {level.title} →
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HRDifficulty
