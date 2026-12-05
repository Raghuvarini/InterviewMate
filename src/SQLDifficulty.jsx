import { useNavigate } from 'react-router-dom'
import './Practice.css'

function SQLDifficulty() {
  const navigate = useNavigate()

  const levels = [
    {
      title: 'Beginner',
      difficulty: 'easy',
      icon: '🌱',
      description: 'Practice SQL basics, queries and simple commands.',
      color: 'easy'
    },
    {
      title: 'Intermediate',
      difficulty: 'medium',
      icon: '⚡',
      description: 'Practice joins, subqueries and aggregate functions.',
      color: 'medium'
    },
    {
      title: 'Advanced',
      difficulty: 'hard',
      icon: '🔥',
      description: 'Challenge yourself with advanced SQL concepts.',
      color: 'hard'
    }
  ]

  return (
    <div className="practice-page">
      <div className="difficulty-heading">
        <span>INTERVIEWMATE / SQL</span>
        <h1>Choose Your SQL Level</h1>
        <p>Select a level to start your interview preparation.</p>
      </div>

      <div className="java-level-grid">
        {levels.map(level => (
          <div
            className={`java-level-card ${level.color}`}
            key={level.difficulty}
          >
            <div className="java-level-icon">{level.icon}</div>
            <h2>{level.title}</h2>
            <p>{level.description}</p>

            <button
              onClick={() =>
                navigate(`/practice/sql/${level.difficulty}`)
              }
            >
              Start {level.title} →
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SQLDifficulty
