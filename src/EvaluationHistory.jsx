
import { useEffect, useState } from 'react'
import './EvaluationHistory.css'

function EvaluationHistory() {
  const [evaluations, setEvaluations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          'https://interviewmate-00d0.onrender.com/api/evaluation/history',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to load evaluation history')
        }

        const data = await response.json()
        setEvaluations(data.evaluations || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [])

  const getMissingPoints = (points) => {
    if (!points) return []

    try {
      const parsed = typeof points === 'string'
        ? JSON.parse(points)
        : points

      return Array.isArray(parsed) ? parsed : [String(parsed)]
    } catch {
      return [String(points)]
    }
  }

  if (loading) {
    return (
      <div className="history-page">
        <h2>Loading evaluation history...</h2>
      </div>
    )
  }

  if (error) {
    return (
      <div className="history-page">
        <h2>{error}</h2>
      </div>
    )
  }

  return (
    <div className="history-page">

      <div className="history-header">
        <span>YOUR PERFORMANCE</span>
        <h1>Evaluation History</h1>
        <p>Review your previous answers and AI evaluation results.</p>
      </div>

      <div className="history-summary">
        <div className="history-summary-card">
          <h3>{evaluations.length}</h3>
          <p>Total Evaluations</p>
        </div>

        <div className="history-summary-card">
          <h3>
            {evaluations.length
              ? (
                  evaluations.reduce(
                    (total, item) => total + (item.score || 0),
                    0
                  ) / evaluations.length
                ).toFixed(1)
              : '0.0'}
            /10
          </h3>
          <p>Average Score</p>
        </div>
      </div>

      {evaluations.length === 0 ? (
        <div className="empty-history">
          <h2>No evaluations yet</h2>
          <p>Complete a practice question and evaluate your answer with AI.</p>
        </div>
      ) : (
        <div className="history-list">

          {evaluations.map((item) => (
            <div className="history-card" key={item.id}>

              <div className="history-card-top">
                <span>QUESTION ID: {item.questionId}</span>

                <div className="history-score">
                  {item.score}/10
                </div>
              </div>

              <h2>{item.questionText}</h2>

              <p className="history-date">
                Evaluated on: {new Date(item.evaluatedAt).toLocaleString()}
              </p>

              <div className="history-answer">
                <h3>Your Submitted Answer</h3>
                <p>{item.submittedAnswer}</p>
              </div>

              <div className="history-metrics">
                <div>
                  <strong>{item.correctness}/10</strong>
                  <span>Correctness</span>
                </div>

                <div>
                  <strong>{item.completeness}/10</strong>
                  <span>Completeness</span>
                </div>

                <div>
                  <strong>{item.relevance}/10</strong>
                  <span>Relevance</span>
                </div>

                <div>
                  <strong>{item.clarity}/10</strong>
                  <span>Clarity</span>
                </div>
              </div>

              <div className="history-feedback">
                <h3>AI Feedback</h3>
                <p>{item.feedback}</p>
              </div>

              <div className="history-feedback">
                <h3>Missing Technical Points</h3>

                {getMissingPoints(item.missingPoints).length > 0 ? (
                  <ul>
                    {getMissingPoints(item.missingPoints).map(
                      (point, index) => (
                        <li key={index}>{point}</li>
                      )
                    )}
                  </ul>
                ) : (
                  <p>No missing points reported.</p>
                )}
              </div>

              <div className="history-improved">
                <h3>Improved Interview Answer</h3>
                <p>{item.improvedAnswer}</p>
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  )
}

export default EvaluationHistory
