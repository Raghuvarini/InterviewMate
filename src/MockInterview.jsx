
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

// LEVEL 1 - BEGINNER (15 QUESTIONS)
const beginnerQuestions = [
  { category: 'HR', question: 'Tell me about yourself.', keywords: ['education', 'skills', 'project', 'goal'] },
  { category: 'Java', question: 'What is Java?', keywords: ['programming', 'object oriented', 'platform independent', 'jvm'] },
  { category: 'Java', question: 'What are the main features of Java?', keywords: ['simple', 'secure', 'portable', 'multithreading', 'platform independent'] },
  { category: 'Java', question: 'What are the four pillars of OOP?', keywords: ['encapsulation', 'inheritance', 'polymorphism', 'abstraction'] },
  { category: 'Java', question: 'What is the difference between JDK, JRE and JVM?', keywords: ['development', 'runtime', 'virtual machine'] },
  { category: 'Java', question: 'What is a constructor in Java?', keywords: ['class', 'initialize', 'object', 'same name'] },
  { category: 'Spring Boot', question: 'What is Spring Boot?', keywords: ['framework', 'auto configuration', 'standalone', 'spring'] },
  { category: 'Spring Boot', question: 'What is dependency injection?', keywords: ['dependency', 'object', 'container', 'injection'] },
  { category: 'Spring Boot', question: 'What is the use of the @RestController annotation?', keywords: ['rest', 'controller', 'json', 'response'] },
  { category: 'SQL', question: 'What is SQL?', keywords: ['structured', 'query', 'database', 'data'] },
  { category: 'SQL', question: 'What is a primary key?', keywords: ['unique', 'null', 'identify', 'record'] },
  { category: 'Web Technologies', question: 'What is the difference between HTML, CSS and JavaScript?', keywords: ['structure', 'style', 'behaviour', 'web'] },
  { category: 'React', question: 'What is React?', keywords: ['javascript', 'library', 'user interface', 'components'] },
  { category: 'HR', question: 'What are your strengths and weaknesses?', keywords: ['strengths', 'weakness', 'improve', 'learning'] },
  { category: 'HR', question: 'Why should we hire you?', keywords: ['skills', 'learning', 'contribute', 'opportunity'] }
]

// LEVEL 2 - INTERMEDIATE (15 QUESTIONS)
const intermediateQuestions = [
  { category: 'Java', question: 'What is the difference between method overloading and method overriding?', keywords: ['same name', 'parameters', 'inheritance', 'compile time', 'runtime'] },
  { category: 'Java', question: 'Explain the difference between an abstract class and an interface.', keywords: ['abstract', 'interface', 'implementation', 'multiple inheritance'] },
  { category: 'Java', question: 'What is exception handling in Java?', keywords: ['try', 'catch', 'finally', 'exception'] },
  { category: 'Java', question: 'What is the difference between ArrayList and LinkedList?', keywords: ['array', 'nodes', 'index', 'insertion', 'access'] },
  { category: 'Java', question: 'What is the difference between HashMap and HashSet?', keywords: ['key', 'value', 'unique', 'map', 'set'] },
  { category: 'Spring Boot', question: 'What is auto-configuration in Spring Boot?', keywords: ['automatic', 'configuration', 'dependencies', 'beans'] },
  { category: 'Spring Boot', question: 'Explain the difference between @Component, @Service and @Repository.', keywords: ['component', 'service', 'repository', 'bean', 'layer'] },
  { category: 'Spring Boot', question: 'What is the difference between GET and POST in REST APIs?', keywords: ['retrieve', 'create', 'request', 'body', 'http'] },
  { category: 'Spring Boot', question: 'What is Spring Data JPA?', keywords: ['database', 'repository', 'jpa', 'hibernate', 'queries'] },
  { category: 'SQL', question: 'Explain the different types of JOINs in SQL.', keywords: ['inner', 'left', 'right', 'full', 'tables'] },
  { category: 'SQL', question: 'What is the difference between WHERE and HAVING?', keywords: ['filter', 'rows', 'groups', 'aggregate'] },
  { category: 'React', question: 'What is the difference between props and state?', keywords: ['props', 'state', 'data', 'parent', 'component'] },
  { category: 'React', question: 'What are useState and useEffect hooks?', keywords: ['state', 'effect', 'component', 'render', 'side effect'] },
  { category: 'Web Technologies', question: 'What is the difference between == and === in JavaScript?', keywords: ['equality', 'strict', 'type', 'comparison'] },
  { category: 'HR', question: 'How do you handle pressure and tight deadlines?', keywords: ['prioritize', 'planning', 'time', 'deadline', 'calm'] }
]

// LEVEL 3 - ADVANCED (15 QUESTIONS)
const advancedQuestions = [
  { category: 'Java', question: 'Explain how HashMap works internally in Java.', keywords: ['hashing', 'bucket', 'key', 'equals', 'collision', 'hashcode'] },
  { category: 'Java', question: 'What is multithreading and why is it used?', keywords: ['thread', 'concurrency', 'parallel', 'performance', 'task'] },
  { category: 'Java', question: 'What is the difference between synchronized and volatile?', keywords: ['thread', 'lock', 'visibility', 'synchronization', 'memory'] },
  { category: 'Java', question: 'Explain the Java Stream API.', keywords: ['stream', 'filter', 'map', 'collect', 'functional'] },
  { category: 'Java', question: 'What is garbage collection in Java?', keywords: ['memory', 'heap', 'objects', 'unused', 'jvm'] },
  { category: 'Spring Boot', question: 'Explain the complete flow of a Spring Boot REST API request.', keywords: ['client', 'controller', 'service', 'repository', 'database', 'response'] },
  { category: 'Spring Boot', question: 'How do you handle exceptions globally in Spring Boot?', keywords: ['exception', 'controlleradvice', 'exceptionhandler', 'response', 'error'] },
  { category: 'Spring Boot', question: 'What is the difference between authentication and authorization?', keywords: ['identity', 'access', 'permission', 'authentication', 'authorization'] },
  { category: 'Spring Boot', question: 'How does Spring Security with JWT authentication work?', keywords: ['jwt', 'token', 'authentication', 'filter', 'authorization'] },
  { category: 'SQL', question: 'What is database normalization and why is it important?', keywords: ['normalization', 'redundancy', 'data', 'tables', 'integrity'] },
  { category: 'SQL', question: 'What are indexes in SQL and how do they improve performance?', keywords: ['index', 'search', 'performance', 'query', 'database'] },
  { category: 'React', question: 'What is the Virtual DOM and how does React use it?', keywords: ['virtual dom', 'real dom', 'diffing', 'update', 'render'] },
  { category: 'React', question: 'How do you manage API calls and loading states in React?', keywords: ['fetch', 'api', 'useeffect', 'loading', 'error'] },
  { category: 'DSA', question: 'Explain the difference between linear search and binary search.', keywords: ['linear', 'binary', 'sorted', 'o(n)', 'o(log n)'] },
  { category: 'HR / Project', question: 'Explain one challenging project you developed and how you solved a technical problem.', keywords: ['project', 'problem', 'solution', 'technology', 'result'] }
]

const levels = [
  {
    name: 'Beginner',
    description: 'Build your fundamentals',
    questions: beginnerQuestions
  },
  {
    name: 'Intermediate',
    description: 'Practise practical technical concepts',
    questions: intermediateQuestions
  },
  {
    name: 'Advanced',
    description: 'Prepare for challenging interviews',
    questions: advancedQuestions
  }
]

function evaluateAnswer(answer, question) {
  const text = answer.trim().toLowerCase()
  const words = text.split(/\s+/).filter(Boolean)

  const matched = question.keywords.filter(keyword =>
    text.includes(keyword.toLowerCase())
  )

  const missing = question.keywords.filter(keyword =>
    !text.includes(keyword.toLowerCase())
  )

  let score = 0

  if (words.length >= 10) score += 3
  if (words.length >= 25) score += 2
  if (words.length >= 40) score += 1

  score += Math.min(4, matched.length)
  score = Math.min(10, score)

  let feedback = ''

  if (!words.length) {
    feedback = 'You did not attempt this question. Prepare an answer and practise explaining it aloud.'
  } else if (words.length < 5) {
    feedback = 'Your answer is too short. Start with a definition, explain the main points and give an example.'
  } else if (matched.length < 2) {
    feedback = 'Your answer needs more relevant concepts. Revise the topic and include important keywords.'
  } else if (score >= 8) {
    feedback = 'Good attempt! You included several relevant concepts. Continue practising clear explanations and practical examples.'
  } else {
    feedback = 'Good start. Improve your answer by explaining the missing concepts and adding a practical example.'
  }

  let improvement = ''

  if (!words.length) {
    improvement = 'Prepare a short answer for this topic and practise it two or three times.'
  } else if (words.length < 10) {
    improvement = 'Explain the definition in more detail. Add at least two important points and one example.'
  } else if (missing.length > 0) {
    improvement = `Revise these concepts: ${missing.join(', ')}.`
  } else {
    improvement = 'Try to add a real-world example and explain where this concept is used.'
  }

  return {
    score,
    matched,
    missing,
    feedback,
    improvement,
    wordCount: words.length
  }
}

function MockInterview() {
  const navigate = useNavigate()
  const recognitionRef = useRef(null)

  const [levelIndex, setLevelIndex] = useState(0)
  const [unlockedLevel, setUnlockedLevel] = useState(() => {
    return Number(localStorage.getItem('mockInterviewUnlockedLevel') || 0)
  })

  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [completed, setCompleted] = useState(false)

  const [listening, setListening] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const [voiceSupported, setVoiceSupported] = useState(true)

  const currentLevel = levels[levelIndex]
  const questions = currentLevel.questions
  const currentQuestion = questions[current]

  const answerKey = `${levelIndex}-${current}`
  const currentAnswer = answers[answerKey] || ''

  // Voice input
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

      setAnswers(prev => {
        const key = `${levelIndex}-${current}`
        return {
          ...prev,
          [key]: `${prev[key] || ''} ${transcript}`.trim()
        }
      })
    }

    recognition.onend = () => setListening(false)

    recognition.onerror = (event) => {
      setListening(false)

      if (event.error === 'no-speech') {
        setVoiceError('No voice detected. Start speaking immediately after clicking the microphone.')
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
        // Recognition may already be stopped.
      }
    }
  }, [current, levelIndex])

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

  const speakQuestion = () => {
    if (!('speechSynthesis' in window)) {
      setVoiceError('Text-to-speech is not supported in this browser.')
      return
    }

    window.speechSynthesis.cancel()

    const speech = new SpeechSynthesisUtterance(currentQuestion.question)
    speech.lang = 'en-IN'
    speech.rate = 0.9

    window.speechSynthesis.speak(speech)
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

  const updateAnswer = (value) => {
    setAnswers(prev => ({
      ...prev,
      [answerKey]: value
    }))
  }

  const changeQuestion = (index) => {
    stopVoice()
    window.speechSynthesis?.cancel()
    setVoiceError('')
    setCurrent(index)
  }

  const finishLevel = () => {
    stopVoice()
    window.speechSynthesis?.cancel()

    const nextUnlocked = Math.max(unlockedLevel, levelIndex + 1)

    setUnlockedLevel(nextUnlocked)
    localStorage.setItem(
      'mockInterviewUnlockedLevel',
      String(nextUnlocked)
    )

    const count = Number(
      localStorage.getItem('mockInterviewCount') || 0
    )

    localStorage.setItem('mockInterviewCount', String(count + 1))
    setCompleted(true)
  }

  const results = questions.map((question, index) => ({
    question: question.question,
    category: question.category,
    answer: answers[`${levelIndex}-${index}`] || '',
    ...evaluateAnswer(
      answers[`${levelIndex}-${index}`] || '',
      question
    )
  }))

  const answered = results.filter(result => result.answer.trim())

  const averageScore = answered.length
    ? answered.reduce((sum, item) => sum + item.score, 0) / answered.length
    : 0

  const completionPercentage = Math.round(
    (answered.length / questions.length) * 100
  )

  const strongTopics = [...new Set(
    answered
      .filter(result => result.score >= 7)
      .map(result => result.category)
  )]

  const weakTopics = [...new Set(
    results
      .filter(result => !result.answer.trim() || result.score < 7)
      .map(result => result.category)
  )]

  const startLevel = (index) => {
    if (index > unlockedLevel) return

    stopVoice()
    window.speechSynthesis?.cancel()

    setLevelIndex(index)
    setCurrent(0)
    setCompleted(false)
    setStarted(true)
    setVoiceError('')
  }

  const restartLevel = () => {
    stopVoice()
    window.speechSynthesis?.cancel()

    setAnswers(prev => {
      const updated = { ...prev }

      questions.forEach((_, index) => {
        delete updated[`${levelIndex}-${index}`]
      })

      return updated
    })

    setCurrent(0)
    setCompleted(false)
    setStarted(true)
    setVoiceError('')
  }

  const goToNextLevel = () => {
    startLevel(levelIndex + 1)
  }

  return (
    <div className="mock-page">
      <style>{`
        .mock-page {
          min-height: 100vh;
          background: #0b1024;
          color: #fff;
          padding: 40px 20px;
          font-family: Arial, sans-serif;
          box-sizing: border-box;
        }
        .mock-container { max-width: 900px; margin: auto; }
        .mock-heading {
          color: #bba5ff;
          font-size: 13px;
          letter-spacing: 2px;
        }
        .mock-card {
          background: #151d38;
          border: 1px solid #343d60;
          border-radius: 18px;
          padding: 30px;
          margin-top: 28px;
        }
        .mock-muted { color: #b8bfd6; line-height: 1.7; }
        .mock-btn {
          background: linear-gradient(135deg, #8055e8, #a78bfa);
          color: white;
          border: 1px solid rgba(255,255,255,0.12);
          padding: 14px 25px;
          border-radius: 30px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 5px 18px rgba(128,85,232,0.2);
        }
        .mock-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(128,85,232,0.4);
        }
        .mock-btn:disabled { opacity: .4; cursor: not-allowed; }
        .mock-secondary { background: #303b61; }
        .mock-textarea {
          width: 100%;
          box-sizing: border-box;
          background: #101831;
          color: white;
          border: 1px solid #505b7c;
          border-radius: 10px;
          padding: 16px;
          font-size: 16px;
          line-height: 1.6;
          resize: vertical;
          margin: 20px 0;
        }
        .mock-progress {
          height: 8px;
          background: #303653;
          border-radius: 20px;
          overflow: hidden;
          margin: 20px 0;
        }
        .mock-progress-fill {
          height: 100%;
          background: #a78bfa;
          transition: width .3s ease;
        }
        .mock-result {
          background: #101831;
          padding: 18px;
          border-radius: 12px;
          margin-top: 15px;
          border: 1px solid #303b61;
        }
        .mock-score {
          color: #c4adff;
          font-size: 25px;
          font-weight: bold;
        }
        .mock-actions {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 25px;
        }
        .mock-tag {
          display: inline-block;
          background: #303b61;
          color: #d7caff;
          border-radius: 20px;
          padding: 6px 12px;
          margin: 4px;
          font-size: 13px;
        }
        .mock-tip {
          border-left: 3px solid #a78bfa;
          padding: 10px 14px;
          margin-top: 12px;
          background: #192343;
          border-radius: 5px;
          color: #d8dced;
          line-height: 1.6;
        }
        .level-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-top: 22px;
        }
        .level-card {
          background: #101831;
          border: 1px solid #414b70;
          border-radius: 14px;
          padding: 20px;
        }
        .level-card.locked { opacity: .5; }
        .level-card h3 { margin-top: 0; }
        .level-card p { color: #b8bfd6; line-height: 1.5; }
        .level-status {
          color: #c4adff;
          font-size: 13px;
          margin: 12px 0;
        }
        @media(max-width:650px) {
          .level-grid { grid-template-columns: 1fr; }
        }
        @media(max-width:600px) {
          .mock-card { padding: 20px; }
          .mock-actions { flex-direction: column; }
          .mock-btn { width: 100%; margin: 5px 0; }
        }
      `}</style>

      <div className="mock-container">
        <p className="mock-heading">INTERVIEWMATE · PRACTICE ARENA</p>
        <h1>AI Mock Interview</h1>
        <p className="mock-muted">
          Practise speaking, improve your answers and review your performance.
        </p>

        {/* LEVEL SELECTION */}
        {!started && !completed && (
          <div className="mock-card">
            <h2>Choose Your Interview Level</h2>
            <p className="mock-muted">
              Complete 15 questions in each level to unlock the next level.
              There are 45 questions in total.
            </p>

            <div className="level-grid">
              {levels.map((level, index) => {
                const locked = index > unlockedLevel
                const completedLevel = index < unlockedLevel

                return (
                  <div
                    className={`level-card ${locked ? 'locked' : ''}`}
                    key={level.name}
                  >
                    <h3>{level.name}</h3>
                    <p>{level.description}</p>
                    <p>15 Questions</p>

                    <div className="level-status">
                      {completedLevel
                        ? '✓ Previous level completed'
                        : locked
                          ? '🔒 Locked'
                          : '✓ Unlocked'}
                    </div>

                    <button
                      className="mock-btn"
                      disabled={locked}
                      onClick={() => startLevel(index)}
                    >
                      {completedLevel
                        ? 'Practise Again'
                        : locked
                          ? 'Locked'
                          : 'Start Level →'}
                    </button>
                  </div>
                )
              })}
            </div>

            <div className="mock-result">
              <h3>Interview Features</h3>
              <p>🎤 Voice-based answer input</p>
              <p>🔊 Listen to interview questions</p>
              <p>📊 Question-wise feedback and performance report</p>
              <p>🔓 Complete levels to unlock advanced questions</p>
            </div>
          </div>
        )}

        {/* INTERVIEW QUESTIONS */}
        {started && !completed && (
          <div className="mock-card">
            <p className="mock-heading">
              LEVEL {levelIndex + 1} · {currentLevel.name.toUpperCase()}
            </p>

            <p className="mock-muted">
              {currentQuestion.category} · Question {current + 1} of 15
            </p>

            <div className="mock-progress">
              <div
                className="mock-progress-fill"
                style={{
                  width: `${((current + 1) / 15) * 100}%`
                }}
              />
            </div>

            <h2>{currentQuestion.question}</h2>

            <button
              className="mock-btn mock-secondary"
              onClick={speakQuestion}
            >
              🔊 Listen to Question
            </button>

            <textarea
              className="mock-textarea"
              rows={7}
              value={currentAnswer}
              onChange={e => updateAnswer(e.target.value)}
              placeholder="Type your answer or use the microphone..."
            />

            <div>
              <button
                className="mock-btn"
                onClick={toggleVoice}
                disabled={!voiceSupported}
              >
                {listening ? '⏹ Stop Recording' : '🎤 Start Voice Answer'}
              </button>

              {listening && (
                <span style={{ color: '#c4adff' }}> Listening...</span>
              )}
            </div>

            {!voiceSupported && (
              <p className="mock-muted">
                Voice input is not supported. Please use Chrome or Edge.
              </p>
            )}

            {voiceError && (
              <p style={{ color: '#ff9b9b' }}>{voiceError}</p>
            )}

            <div className="mock-actions">
              <button
                className="mock-btn mock-secondary"
                disabled={current === 0}
                onClick={() => changeQuestion(current - 1)}
              >
                ← Previous
              </button>

              {current < questions.length - 1 ? (
                <button
                  className="mock-btn"
                  onClick={() => changeQuestion(current + 1)}
                >
                  Next Question →
                </button>
              ) : (
                <button className="mock-btn" onClick={finishLevel}>
                  Finish Level →
                </button>
              )}
            </div>

            <p className="mock-muted">
              You can move between questions. Your typed and voice answers
              remain saved while you complete this level.
            </p>
          </div>
        )}

        {/* LEVEL REPORT */}
        {completed && (
          <>
            <div className="mock-card">
              <p className="mock-heading">
                LEVEL {levelIndex + 1} · {currentLevel.name.toUpperCase()}
              </p>

              <h2>🎉 Level Completed!</h2>
              <p className="mock-muted">
                Your interview practice report for this level.
              </p>

              <div className="mock-result">
                <p className="mock-muted">Average practice score</p>
                <div className="mock-score">
                  {averageScore.toFixed(1)}/10
                </div>
              </div>

              <div className="mock-result">
                <h3>Questions Answered</h3>
                <div className="mock-score">
                  {answered.length}/15
                </div>
                <p className="mock-muted">
                  Completion: {completionPercentage}%
                </p>
              </div>

              <div className="mock-result">
                <h3>💪 Your Strengths</h3>
                {strongTopics.length > 0 ? (
                  <>
                    <p className="mock-muted">
                      Categories where your answers scored 7 or more:
                    </p>
                    {strongTopics.map(topic => (
                      <span className="mock-tag" key={topic}>{topic}</span>
                    ))}
                  </>
                ) : (
                  <p className="mock-muted">
                    Keep practising. Your stronger topics will appear here
                    when your answers include more relevant concepts.
                  </p>
                )}
              </div>

              <div className="mock-result">
                <h3>📚 Areas to Improve</h3>
                {weakTopics.length > 0 ? (
                  weakTopics.map(topic => (
                    <span className="mock-tag" key={topic}>{topic}</span>
                  ))
                ) : (
                  <p className="mock-muted">
                    Good work! Continue revising all topics.
                  </p>
                )}
              </div>

              <div className="mock-result">
                <h3>🎯 Improvement Advice</h3>
                <ul className="mock-muted">
                  <li>Try to answer every question.</li>
                  <li>Start technical answers with a clear definition.</li>
                  <li>Explain important points with practical examples.</li>
                  <li>Revise concepts whose keywords you missed.</li>
                  <li>Practise speaking in simple, clear English.</li>
                </ul>
              </div>

              <div className="mock-result">
                <h3>🎤 Speaking Tips</h3>
                <div className="mock-tip">
                  <b>1. Speak slowly:</b> Use a comfortable speaking pace.
                </div>
                <div className="mock-tip">
                  <b>2. Pause:</b> Think before answering difficult questions.
                </div>
                <div className="mock-tip">
                  <b>3. Use simple English:</b> Focus on clear explanations.
                </div>
                <div className="mock-tip">
                  <b>4. Practise aloud:</b> Speak your answers daily.
                </div>
                <div className="mock-tip">
                  <b>5. Be honest:</b> If you do not know an answer, explain what you understand.
                </div>
                <p className="mock-muted">
                  Note: This report uses answer length and keyword matching.
                  It does not measure actual pronunciation, hesitation or vocal confidence.
                </p>
              </div>
            </div>

            {/* QUESTION-WISE FEEDBACK */}
            <div className="mock-card">
              <h2>Question-wise Feedback</h2>

              {results.map((result, index) => (
                <div className="mock-result" key={index}>
                  <p className="mock-heading">
                    {result.category} · QUESTION {index + 1}
                  </p>

                  <h3>{result.question}</h3>

                  <p className="mock-muted">
                    Your answer: {result.answer || 'Not answered'}
                  </p>

                  <p className="mock-score">
                    {result.answer ? `${result.score}/10` : 'Not attempted'}
                  </p>

                  <p className="mock-muted">{result.feedback}</p>

                  <p className="mock-muted">
                    Concepts included: {result.matched.length
                      ? result.matched.join(', ')
                      : 'No relevant keywords detected'}
                  </p>

                  <p className="mock-muted">
                    Concepts to review: {result.missing.length
                      ? result.missing.join(', ')
                      : 'Add a practical example'}
                  </p>

                  <div className="mock-tip">
                    <b>How to improve:</b> {result.improvement}
                  </div>
                </div>
              ))}
            </div>

            <div className="mock-actions">
              <button className="mock-btn mock-secondary" onClick={restartLevel}>
                Practise This Level Again
              </button>

              {levelIndex < levels.length - 1 ? (
                <button className="mock-btn" onClick={goToNextLevel}>
                  Unlock Level {levelIndex + 2} →
                </button>
              ) : (
                <button
                  className="mock-btn"
                  onClick={() => {
                    setStarted(false)
                    setCompleted(false)
                  }}
                >
                  All Levels Completed!
                </button>
              )}

              <button
                className="mock-btn mock-secondary"
                onClick={() => navigate('/dashboard')}
              >
                Dashboard
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default MockInterview
