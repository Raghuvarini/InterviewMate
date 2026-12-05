
import { useNavigate } from 'react-router-dom'
import './Practice.css'

function WebTechnologiesDifficulty() {
  const navigate = useNavigate()

  const levels = [
    {
      title: 'Beginner',
      difficulty: 'easy',
      icon: '🌱',
      description: 'Learn HTML, CSS, JavaScript fundamentals and web basics.',
      color: 'easy'
    },
    {
      title: 'Intermediate',
      difficulty: 'medium',
      icon: '⚡',
      description: 'Practice responsive design, DOM manipulation and React basics.',
      color: 'medium'
    },
    {
      title: 'Advanced',
      difficulty: 'hard',
      icon: '🔥',
      description: 'Challenge yourself with advanced JavaScript, React and web concepts.',
      color: 'hard'
    }
  ]

  return (
    <div className="practice-page">
      <div className="difficulty-heading">
        <span>INTERVIEWMATE / WEB TECHNOLOGIES</span>
        <h1>Choose Your Web Technologies Level</h1>
        <p>Select a level to start your interview preparation.</p>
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
              onClick={() =>
                navigate(`/practice/web-technologies/${level.difficulty}`)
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

export default WebTechnologiesDifficulty
