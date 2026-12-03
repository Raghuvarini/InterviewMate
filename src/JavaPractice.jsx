
import { useEffect, useState, useRef } from 'react'
import './JavaPractice.css'

function JavaPractice() {
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [message, setMessage] = useState('')
  const [evaluationError, setEvaluationError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [evaluation, setEvaluation] = useState(null)

  // Voice practice states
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

  const API = 'http://localhost:8080'

  // Fetch progress
  const fetchProgress = async (totalFallback = questions.length) => {
    try {
      const token = localStorage.getItem('token')

      const response = await fetch(
        `${API}/api/questions/progress?category=Java`,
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
      console.error('Progress error:', err)

      setProgress(prev => ({
        ...prev,
        totalQuestions: totalFallback || prev.totalQuestions
      }))
    }
  }

  // Fetch Java questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await fetch(
          `${API}/api/questions/category/Java`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to load Java questions')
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
  }, [])

  const currentQuestion = questions[currentIndex]

  // Set up voice recognition for the current question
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

      setUserAnswer(prev =>
        `${prev} ${transcript}`.trim()
      )
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognition.onerror = (event) => {
      setListening(false)

      if (event.error === 'no-speech') {
        setVoiceError(
          'No voice detected. Click Start Speaking and begin speaking immediately.'
        )
      } else if (event.error === 'not-allowed') {
        setVoiceError(
          'Microphone permission denied. Allow microphone access in browser settings.'
        )
      } else if (event.error === 'audio-capture') {
        setVoiceError(
          'Microphone not detected. Check your microphone connection.'
        )
      } else {
        setVoiceError(`Voice error: ${event.error}. Please try again.`)
      }
    }

    recognitionRef.current = recognition

    return () => {
      try {
        recognition.stop()
      } catch {
        // Recognition may already be stopped
      }

      recognitionRef.current = null
    }
  }, [currentIndex])

  // Stop voice recognition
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

  // Start or stop speaking
  const toggleVoice = () => {
    if (submitted) return

    if (!recognitionRef.current) {
      setVoiceError(
        'Voice input is not supported. Please use Chrome or Edge.'
      )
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
        setVoiceError(
          'Unable to start microphone. Please try again.'
        )
      }
    }
  }

  // Read question aloud
  const speakQuestion = () => {
    if (!('speechSynthesis' in window)) {
      setVoiceError(
        'Text-to-speech is not supported in this browser.'
      )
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

  // Submit answer
  const submitAnswer = async () => {
    if (!userAnswer.trim()) {
      setMessage('Please type or speak your answer first.')
      return
    }

    try {
      stopVoice()
      window.speechSynthesis?.cancel()

      setIsSubmitting(true)
      setMessage('')
      setEvaluation(null)
      setEvaluationError('')

      const token = localStorage.getItem('token')

      const response = await fetch(
        `${API}/api/questions/${currentQuestion.id}/answer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            answerText: userAnswer
          })
        }
      )

      const result = await response.text()

      if (!response.ok) {
        throw new Error(result || 'Unable to submit answer')
      }

      setSubmitted(true)
      setMessage(result || 'Answer submitted successfully!')

      await fetchProgress(questions.length)

    } catch (err) {
      setMessage(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  // AI evaluation
  const evaluateAnswer = async () => {
    try {
      setIsEvaluating(true)
      setEvaluationError('')
      setEvaluation(null)

      const token = localStorage.getItem('token')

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
        const errorMessage =
          typeof result === 'string'
            ? result
            : result.message || 'Unable to evaluate answer'

        if (
          response.status === 409 &&
          errorMessage.toLowerCase().includes('already submitted')
        ) {
          setSubmitted(true)
          setMessage(
            'Your answer is already submitted. You can evaluate it now.'
          )
          await fetchProgress()
          return
        }

        throw new Error(errorMessage)
      }

      setEvaluation(result.evaluation ?? result)

    } catch (err) {
      setEvaluationError(err.message)
    } finally {
      setIsEvaluating(false)
    }
  }

  // Change question
  const changeQuestion = (index) => {
    if (index < 0 || index >= questions.length) return

    stopVoice()
    window.speechSynthesis?.cancel()

    setCurrentIndex(index)
    setUserAnswer('')
    setMessage('')
    setSubmitted(false)
    setEvaluation(null)
    setEvaluationError('')
    setVoiceError('')
  }

  if (loading) {
    return (
      <div className="java-practice-page">
        <h2>Loading Java questions...</h2>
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
        <h2>No Java questions available.</h2>
      </div>
    )
  }

  const missingPoints = evaluation?.missingPoints

  return (
    <div className="java-practice-page">

      <style>{`
        .voice-practice-controls {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin: 18px 0;
        }

        .voice-practice-btn {
          background: #303b61;
          color: white;
          border: 1px solid #68749b;
          border-radius: 8px;
          padding: 12px 18px;
          cursor: pointer;
          font-weight: 600;
        }

        .voice-practice-btn:hover:not(:disabled) {
          background: #46547d;
        }

        .voice-practice-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .voice-listening {
          color: #16c784;
          font-weight: 600;
          margin-top: 10px;
        }

        .voice-error {
          color: #ff8585;
          margin-top: 10px;
        }
      `}</style>

      {/* Page Header */}
      <div className="java-practice-header">
        <span>TECHNICAL PRACTICE / JAVA</span>

        <h1>Java Interview Practice</h1>

        <p>
          Strengthen your Java fundamentals, one question at a time.
        </p>
      </div>

      {/* Progress Section */}
      <div className="java-progress">

        <div className="progress-summary">
          <span>Java Practice Progress</span>

          <strong>
            {progress.completionPercentage}% Completed
          </strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${Math.min(
                100,
                Math.max(0, progress.completionPercentage)
              )}%`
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

        <p>
          Type your answer or speak your answer using the microphone.
        </p>

        {/* Listen to Question */}
        <button
          type="button"
          className="voice-practice-btn"
          onClick={speakQuestion}
        >
          🔊 Listen to Question
        </button>

        {/* Answer Text Area */}
        <textarea
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Type your answer here or click Start Speaking..."
          rows="6"
          disabled={submitted}
        />

        {/* Voice Controls */}
        <div className="voice-practice-controls">

          <button
            type="button"
            className="voice-practice-btn"
            onClick={toggleVoice}
            disabled={!voiceSupported || submitted}
          >
            {listening
              ? '⏹ Stop Speaking'
              : '🎤 Start Speaking'}
          </button>

          {listening && (
            <span className="voice-listening">
              ● Listening... Speak now
            </span>
          )}

        </div>

        {!voiceSupported && (
          <p className="voice-error">
            Voice input is not supported in this browser.
            Please use Google Chrome or Microsoft Edge.
          </p>
        )}

        {voiceError && (
          <p className="voice-error">
            {voiceError}
          </p>
        )}

        {/* Submit Answer */}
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
          <p className="submission-message">
            {message}
          </p>
        )}

        {/* Evaluate Button */}
        {submitted && (
          <div>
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
          </div>
        )}

        {evaluationError && (
          <p className="submission-message">
            {evaluationError}
          </p>
        )}

        {/* Evaluation Results */}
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
              <p>{evaluation.feedback || 'No feedback available.'}</p>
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
            onClick={() => changeQuestion(currentIndex - 1)}
            disabled={currentIndex === 0}
          >
            ← Previous
          </button>

          <button
            onClick={() => changeQuestion(currentIndex + 1)}
            disabled={currentIndex === questions.length - 1}
          >
            Next Question →
          </button>

        </div>

      </div>
    </div>
  )
}

export default JavaPractice
