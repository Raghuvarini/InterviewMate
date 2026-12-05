
import { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './JavaPractice.css'

function WebTechnologiesPractice() {
  const navigate = useNavigate()
  const { difficulty: selectedDifficulty } = useParams()

  const difficulty =
    selectedDifficulty?.toLowerCase() === 'easy' ? 'Easy' :
    selectedDifficulty?.toLowerCase() === 'medium' ? 'Medium' :
    'Hard'

  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [evaluation, setEvaluation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [evaluationError, setEvaluationError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isEvaluating, setIsEvaluating] = useState(false)

  const [listening, setListening] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const [voiceSupported, setVoiceSupported] = useState(true)

  const recognitionRef = useRef(null)

  const [progress, setProgress] = useState({
    totalQuestions: 0,
    answeredQuestions: 0,
    remainingQuestions: 0,
    completionPercentage: 0
  })

  const API = 'https://interviewmate-00d0.onrender.com'
  const token = localStorage.getItem('token')

  const currentQuestion = questions[currentIndex]

  // Fetch progress for selected difficulty
  const fetchProgress = async (totalFallback = questions.length) => {
    try {
      const response = await fetch(
        `${API}/api/questions/progress?category=Web%20Technologies&difficulty=${difficulty}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        throw new Error('Unable to load progress')
      }

      const result = await response.json()
      const data = result.progress || result

      const total = Number(
        data.totalQuestions ??
        data.totalQuestionCount ??
        data.totalCount ??
        data.total ??
        totalFallback
      )

      const answered = Number(
        data.answeredQuestions ??
        data.attemptedQuestions ??
        data.questionsPractised ??
        data.questionsAnswered ??
        data.answeredCount ??
        data.completedQuestions ??
        data.answered ??
        0
      )

      const remaining = Number(
        data.remainingQuestions ??
        data.remaining ??
        Math.max(0, total - answered)
      )

      const percentage = Number(
        data.completionPercentage ??
        data.progressPercentage ??
        data.percentage ??
        (total > 0 ? (answered / total) * 100 : 0)
      )

      setProgress({
        totalQuestions: total,
        answeredQuestions: answered,
        remainingQuestions: remaining,
        completionPercentage: Math.round(percentage)
      })

    } catch (err) {
      console.error('Web Technologies progress error:', err)

      setProgress(prev => ({
        ...prev,
        totalQuestions: totalFallback || prev.totalQuestions
      }))
    }
  }

  // Fetch questions based on difficulty
  useEffect(() => {
    const fetchQuestions = async () => {
      if (!token) {
        navigate('/login')
        return
      }

      try {
        setLoading(true)
        setError('')
        setQuestions([])
        setCurrentIndex(0)
        setAnswer('')
        setMessage('')
        setSubmitted(false)
        setEvaluation(null)
        setEvaluationError('')
        setVoiceError('')
        
        setProgress({
          totalQuestions: 0,
          answeredQuestions: 0,
          remainingQuestions: 0,
          completionPercentage: 0
        })

        const response = await fetch(
          `${API}/api/questions/category/Web%20Technologies/difficulty/${difficulty}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to load Web Technologies questions')
        }

        const data = await response.json()
        setQuestions(data)

        await fetchProgress(data.length)

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchQuestions()
  }, [difficulty])

  // Voice recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setVoiceSupported(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-IN'
    recognition.continuous = true
    recognition.interimResults = false

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .slice(event.resultIndex)
        .map(result => result[0].transcript)
        .join(' ')

      setAnswer(prev => `${prev} ${transcript}`.trim())
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognition.onerror = (event) => {
      setListening(false)

      if (event.error === 'no-speech') {
        setVoiceError('No voice detected. Please speak after starting the microphone.')
      } else if (event.error === 'not-allowed') {
        setVoiceError('Microphone permission denied. Allow microphone access in browser settings.')
      } else if (event.error === 'audio-capture') {
        setVoiceError('Microphone not detected. Check your microphone connection.')
      } else {
        setVoiceError(`Voice error: ${event.error}. Please try again.`)
      }
    }

    recognitionRef.current = recognition

    return () => {
      try {
        recognition.stop()
      } catch {
        // Already stopped
      }
    }
  }, [])

  const stopVoice = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        // Already stopped
      }
    }

    setListening(false)
  }

  const toggleVoice = () => {
    if (!recognitionRef.current) {
      setVoiceError('Voice input is not supported. Please use Chrome or Edge.')
      return
    }

    setVoiceError('')

    if (listening) {
      stopVoice()
    } else {
      try {
        recognitionRef.current.start()
        setListening(true)
      } catch {
        setVoiceError('Unable to start microphone. Please try again.')
      }
    }
  }

  const speakQuestion = () => {
    if (!currentQuestion) return

    if (!('speechSynthesis' in window)) {
      setVoiceError('Text-to-speech is not supported in this browser.')
      return
    }

    window.speechSynthesis.cancel()

    const speech = new SpeechSynthesisUtterance(
      currentQuestion.questionText
    )

    speech.lang = 'en-IN'
    speech.rate = 0.9

    window.speechSynthesis.speak(speech)
  }

  // Submit Answer
  const submitAnswer = async () => {
    if (!answer.trim()) {
      setMessage('Please write or speak your answer first.')
      return
    }

    stopVoice()
    window.speechSynthesis?.cancel()

    try {
      setIsSubmitting(true)
      setMessage('')
      setEvaluation(null)
      setEvaluationError('')

      const response = await fetch(
        `${API}/api/questions/${currentQuestion.id}/answer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            answerText: answer
          })
        }
      )

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          result.message || 'Answer submission failed'
        )
      }

      setSubmitted(true)
      setMessage('Answer submitted successfully!')

      await fetchProgress(questions.length)

    } catch (err) {
      setMessage(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  // AI Evaluation
  const evaluateAnswer = async () => {
    try {
      setIsEvaluating(true)
      setEvaluationError('')
      setEvaluation(null)

      const response = await fetch(
        `${API}/api/evaluation/${currentQuestion.id}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.message || result.error || 'AI evaluation failed'
        )
      }

      setEvaluation(result.evaluation ?? result)

    } catch (err) {
      setEvaluationError(err.message)
    } finally {
      setIsEvaluating(false)
    }
  }

  // Reset question
  const resetQuestion = () => {
    stopVoice()
    window.speechSynthesis?.cancel()

    setAnswer('')
    setEvaluation(null)
    setMessage('')
    setEvaluationError('')
    setSubmitted(false)
    setVoiceError('')
  }

  // Navigation
  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      resetQuestion()
      setCurrentIndex(prev => prev + 1)
    }
  }

  const previousQuestion = () => {
    if (currentIndex > 0) {
      resetQuestion()
      setCurrentIndex(prev => prev - 1)
    }
  }

  if (loading) {
    return (
      <div className="java-practice-page">
        <h2>Loading Web Technologies questions...</h2>
      </div>
    )
  }

  if (error) {
    return (
      <div className="java-practice-page">
        <h2>{error}</h2>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="java-practice-page">
        <h2>No Web Technologies questions available.</h2>
      </div>
    )
  }

  const missingPoints = evaluation?.missingPoints

  return (
    <div className="java-practice-page">

      <style>{`
        .voice-controls {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 12px 0;
        }

        .voice-btn {
          padding: 9px 16px;
          font-size: 13px;
          border-radius: 8px;
          cursor: pointer;
          border: none;
          background: #303b61;
          color: white;
        }

        .voice-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .voice-status {
          color: #8055e8;
          margin: 8px 0;
          font-size: 14px;
        }

        .voice-error {
          color: #d9534f;
          font-size: 14px;
        }
      `}</style>

      {/* Header */}
      <div className="java-practice-header">
        <span>TECHNICAL PRACTICE / WEB TECHNOLOGIES / {difficulty.toUpperCase()}</span>
        <h1>Web Technologies Interview Practice - {difficulty}</h1>
        <p>
          Strengthen your HTML, CSS, JavaScript and React fundamentals,
          one question at a time.
        </p>
      </div>

      {/* Progress */}
      <div className="java-progress">

        <div className="progress-summary">
          <span>Web Technologies {difficulty} Practice Progress</span>
          <strong>
            {progress.completionPercentage}% Completed
          </strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${Math.min(100, Math.max(0, progress.completionPercentage))}%`
            }}
          />
        </div>

        <div className="progress-counts">
          <span>Answered: {progress.answeredQuestions}</span>
          <span>Remaining: {progress.remainingQuestions}</span>
          <span>Total: {progress.totalQuestions}</span>
        </div>

      </div>

      {/* Question Card */}
      <div className="java-question-card">

        <span className="question-number">
          QUESTION {String(currentIndex + 1).padStart(2, '0')} OF {questions.length}
        </span>

        <h2>{currentQuestion.questionText}</h2>

        <p>Type your answer or speak your answer using the microphone.</p>

        {/* Listen to Question */}
        <div className="voice-controls">
          <button
            type="button"
            className="voice-btn"
            onClick={speakQuestion}
          >
            🔊 Listen to Question
          </button>
        </div>

        <textarea
          rows="6"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer or speak using the microphone..."
          disabled={submitted}
        />

        {/* Voice Input */}
        <div className="voice-controls">
          <button
            type="button"
            className="voice-btn"
            onClick={toggleVoice}
            disabled={!voiceSupported || submitted}
          >
            {listening ? '⏹ Stop Recording' : '🎤 Start Speaking'}
          </button>

          {listening && (
            <span className="voice-status">
              Listening... Speak now.
            </span>
          )}
        </div>

        {!voiceSupported && (
          <p className="voice-error">
            Voice input is not supported. Please use Chrome or Edge.
          </p>
        )}

        {voiceError && (
          <p className="voice-error">{voiceError}</p>
        )}

        <button
          className="submit-answer-btn"
          onClick={submitAnswer}
          disabled={isSubmitting || submitted}
        >
          {isSubmitting
            ? 'Submitting...'
            : submitted
              ? 'Answer Submitted'
              : 'Submit Answer'}
        </button>

        {message && (
          <p className="submission-message">{message}</p>
        )}

        {/* Evaluate with AI */}
        {submitted && (
          <button
            className="submit-answer-btn"
            onClick={evaluateAnswer}
            disabled={isEvaluating || evaluation !== null}
          >
            {isEvaluating
              ? 'AI is evaluating...'
              : evaluation
                ? 'Evaluation Completed'
                : 'Evaluate with AI'}
          </button>
        )}

        {evaluationError && (
          <p className="submission-message">
            {evaluationError}
          </p>
        )}

        {/* AI Evaluation Results */}
        {evaluation && (
          <div className="ai-evaluation">

            <h2>AI Evaluation Results</h2>

            <div className="evaluation-score">
              <h1>{evaluation.score ?? 'N/A'}/10</h1>
              <p>Your Overall Score</p>
            </div>

            <div className="evaluation-details">
              <p>
                <strong>Correctness:</strong> {evaluation.correctness ?? 'N/A'}/10
              </p>
              <p>
                <strong>Completeness:</strong> {evaluation.completeness ?? 'N/A'}/10
              </p>
              <p>
                <strong>Relevance:</strong> {evaluation.relevance ?? 'N/A'}/10
              </p>
              <p>
                <strong>Clarity:</strong> {evaluation.clarity ?? 'N/A'}/10
              </p>
            </div>

            <div className="evaluation-feedback">
              <h3>AI Feedback</h3>
              <p>
                {evaluation.feedback || 'No feedback available.'}
              </p>
            </div>

            <div className="evaluation-feedback">
              <h3>Missing Technical Points</h3>

              {Array.isArray(missingPoints) ? (
                <ul>
                  {missingPoints.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p>
                  {missingPoints
                    ? String(missingPoints)
                    : 'No missing points reported.'}
                </p>
              )}
            </div>

            <div className="evaluation-feedback">
              <h3>Improved Interview Answer</h3>
              <p>
                {evaluation.improvedAnswer || 'No improved answer available.'}
              </p>
            </div>

          </div>
        )}

        {/* Navigation */}
        <div className="question-navigation">

          <button
            onClick={previousQuestion}
            disabled={
              currentIndex === 0 ||
              isSubmitting ||
              isEvaluating
            }
          >
            ← Previous
          </button>

          <button
            onClick={nextQuestion}
            disabled={
              currentIndex === questions.length - 1 ||
              isSubmitting ||
              isEvaluating
            }
          >
            Next Question →
          </button>

        </div>

      </div>
    </div>
  )
}

export default WebTechnologiesPractice
