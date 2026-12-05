import './Practice.css'
import { useNavigate } from 'react-router-dom'

const categories = [
  {
    title: 'Java',
    description: 'Core Java, OOP, Collections and Exception Handling',
    icon: '☕',
    path: '/practice/java',
    available: true
  },
  {
    title: 'Spring Boot',
    description: 'Annotations, REST APIs, Spring Data JPA',
    icon: '🍃',
    path: '/practice/springboot',
    available: true
  },
  {
    title: 'SQL',
    description: 'Queries, Joins, Subqueries and Database Concepts',
    icon: '🗄️',
    path: '/practice/sql',
    available: true
  },
  {
    title: 'DSA',
    description: 'Arrays, Strings, Searching and Sorting',
    icon: '🧩',
    path: '/practice/dsa',
    available: true
  },
  {
    title: 'Web Technologies',
    description: 'HTML, CSS, JavaScript and React',
    icon: '🌐',
    path: '/practice/web-technologies',
    available: true
  },
  {
    title: 'HR Interview',
    description: 'Self Introduction, Strengths and HR Questions',
    icon: '💼',
    path: '/practice/hr',
    available: true
  }
]

function Practice() {
  const navigate = useNavigate()

  return (
    <div className="practice-page">
      <h1>Technical Practice</h1>
      <p>Choose a subject and start preparing for your interviews.</p>

      <div className="practice-grid">
        {categories.map((category) => (
          <div className="practice-card" key={category.title}>
            <span className="practice-icon">{category.icon}</span>
            <h2>{category.title}</h2>
            <p>{category.description}</p>

            <button
              onClick={() => navigate(category.path)}
              disabled={!category.available}
            >
              {category.available ? 'Start Practice →' : 'Coming Soon'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Practice