import { useNavigate } from 'react-router-dom'
import './Practice.css'

function SpringBootDifficulty() {
  const navigate = useNavigate()

  const levels = [
    {
      title: 'Beginner',
      difficulty: 'easy',
      icon: '🌱',
      description: 'Practice Spring Boot basics and annotations.',
      color: 'easy'
    },
    {
      title: 'Intermediate',
      difficulty: 'medium',
      icon: '⚡',
      description: 'Practice REST APIs, JPA and dependency injection.',
      color: 'medium'
    },
    {
      title: 'Advanced',
      difficulty: 'hard',
      icon: '🔥',
      description: 'Practice advanced Spring Boot concepts.',
      color: 'hard'
    }
  ]

  return (
    <div className="practice-page">
      <div className="difficulty-heading">
        <span>INTERVIEWMATE / SPRING BOOT</span>
        <h1>Choose Your Spring Boot Level</h1>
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
                navigate(`/practice/springboot/${level.difficulty}`)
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

export default SpringBootDifficulty