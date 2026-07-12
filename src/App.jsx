import { useState, useEffect, useCallback, useRef } from 'react';
import { CATEGORIES, getQuestionsByCategory, questions, buildTestSeries, TEST_SERIES_KEY, TEST_SERIES_SIZE, TOPIC_CATEGORIES } from './data/questions';
import { prepareQuiz } from './utils/shuffle';
import {
  loadProgress,
  recordAttempt,
  getAttemptStats,
  clearProgress,
  wasAnsweredCorrectly,
  getQuestionProgress,
} from './utils/progress';
import InstallPWA from './components/InstallPWA';
import './App.css';

const TIMER_SECONDS = 30;

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

function HomeButton({ onClick }) {
  return (
    <button
      type="button"
      className="home-btn"
      onClick={onClick}
      aria-label="Go to home"
      title="Home"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
      </svg>
    </button>
  );
}

function App() {
  const [started, setStarted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [timedOut, setTimedOut] = useState(false);
  const [copied, setCopied] = useState(false);

  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [timerEnabled, setTimerEnabled] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [progress, setProgress] = useState(loadProgress);
  const [sessionAnswers, setSessionAnswers] = useState({});
  const savedQuestionRef = useRef(null);

  const currentQuestion = quizQuestions[currentIndex];
  const total = quizQuestions.length;

  useEffect(() => {
    setCopied(false);
    savedQuestionRef.current = null;
  }, [currentIndex]);

  const saveAttemptOnce = useCallback((correct, wasTimedOut = false) => {
    if (!currentQuestion || savedQuestionRef.current === currentQuestion.id) return;
    savedQuestionRef.current = currentQuestion.id;
    setProgress((prev) =>
      recordAttempt(prev, currentQuestion.id, { correct, timedOut: wasTimedOut })
    );
  }, [currentQuestion]);

  const handleCopyCode = async () => {
    if (!currentQuestion) return;
    try {
      await navigator.clipboard.writeText(currentQuestion.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = currentQuestion.code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleTimeUp = useCallback(() => {
    if (!currentQuestion || savedQuestionRef.current === currentQuestion.id) return;
    savedQuestionRef.current = currentQuestion.id;
    setProgress((prev) =>
      recordAttempt(prev, currentQuestion.id, { correct: false, timedOut: true })
    );
    setSessionAnswers((prev) => ({
      ...prev,
      [currentIndex]: {
        selected: null,
        answered: true,
        timedOut: true,
        scored: false,
      },
    }));
    setTimedOut(true);
    setAnswered(true);
  }, [currentQuestion, currentIndex]);

  useEffect(() => {
    if (!started || finished || answered || !timerEnabled) return;
    if (currentQuestion && wasAnsweredCorrectly(progress, currentQuestion.id)) return;

    if (timeLeft <= 0) {
      handleTimeUp();
      return;
    }

    const id = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [started, finished, answered, timerEnabled, timeLeft, handleTimeUp, currentQuestion, progress]);

  const applyQuestionState = (index, questionList = quizQuestions) => {
    const question = questionList[index];
    const saved = sessionAnswers[index];

    if (saved) {
      setSelected(saved.selected);
      setAnswered(saved.answered);
      setTimedOut(saved.timedOut);
    } else if (question && wasAnsweredCorrectly(progress, question.id)) {
      setSelected(question.answer);
      setAnswered(false);
      setTimedOut(false);
    } else {
      setSelected(null);
      setAnswered(false);
      setTimedOut(false);
    }
    setTimeLeft(TIMER_SECONDS);
  };

  const handleStart = (categoryKey) => {
    const pool =
      categoryKey === TEST_SERIES_KEY
        ? buildTestSeries(TEST_SERIES_SIZE)
        : getQuestionsByCategory(categoryKey);

    if (pool.length === 0) return;

    const prepared = prepareQuiz(pool, { shuffleQuestions, shuffleOptions });
    setQuizQuestions(prepared);
    setSelectedCategory(categoryKey);
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
    setSessionAnswers({});
    setStarted(true);

    const first = prepared[0];
    if (first && wasAnsweredCorrectly(progress, first.id)) {
      setSelected(first.answer);
      setAnswered(false);
      setTimedOut(false);
    } else {
      setSelected(null);
      setAnswered(false);
      setTimedOut(false);
    }
    setTimeLeft(TIMER_SECONDS);
  };

  const handleSelect = (index) => {
    if (answered) return;
    setSelected(index);
  };

  const handleSubmit = () => {
    if (selected === null || answered) return;

    const correct = selected === currentQuestion.answer;
    if (correct) setScore((s) => s + 1);
    saveAttemptOnce(correct, false);
    setAnswered(true);
    setSessionAnswers((prev) => ({
      ...prev,
      [currentIndex]: {
        selected,
        answered: true,
        timedOut: false,
        scored: correct,
      },
    }));
  };

  const goToIndex = (index) => {
    if (index < 0 || index >= total) return;
    setCurrentIndex(index);
    applyQuestionState(index);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= total) {
      setFinished(true);
      return;
    }
    goToIndex(currentIndex + 1);
  };

  const handlePrevious = () => {
    if (currentIndex <= 0) return;
    goToIndex(currentIndex - 1);
  };

  const handleSkip = () => {
    if (answered || !wasAnsweredCorrectly(progress, currentQuestion.id)) return;

    const correctIndex = currentQuestion.answer;
    setScore((s) => s + 1);
    setSelected(correctIndex);
    setAnswered(true);
    setTimedOut(false);
    setSessionAnswers((prev) => ({
      ...prev,
      [currentIndex]: {
        selected: correctIndex,
        answered: true,
        timedOut: false,
        scored: true,
        skipped: true,
      },
    }));

    if (currentIndex + 1 >= total) {
      setFinished(true);
      return;
    }

    const nextIndex = currentIndex + 1;
    const nextQuestion = quizQuestions[nextIndex];
    const nextSaved = sessionAnswers[nextIndex];
    setCurrentIndex(nextIndex);

    if (nextSaved) {
      setSelected(nextSaved.selected);
      setAnswered(nextSaved.answered);
      setTimedOut(nextSaved.timedOut);
    } else if (nextQuestion && wasAnsweredCorrectly(progress, nextQuestion.id)) {
      setSelected(nextQuestion.answer);
      setAnswered(false);
      setTimedOut(false);
    } else {
      setSelected(null);
      setAnswered(false);
      setTimedOut(false);
    }
    setTimeLeft(TIMER_SECONDS);
  };

  const handleRestart = () => {
    setStarted(false);
    setQuizQuestions([]);
    setCurrentIndex(0);
    setSelected(null);
    setScore(0);
    setAnswered(false);
    setFinished(false);
    setTimedOut(false);
    setTimeLeft(TIMER_SECONDS);
    savedQuestionRef.current = null;
    setSessionAnswers({});
  };

  const handleClearProgress = () => {
    setProgress(clearProgress());
  };

  const overallStats = getAttemptStats(
    progress,
    questions.map((q) => q.id)
  );

  if (!started) {
    return (
      <>
        <InstallPWA />
        <div className="app">
        <div className="card start-card">
          <div className="logo">JS</div>
          <h1>JavaScript Output Quiz</h1>
          <p className="subtitle">
            Click a category to start. Adjust shuffle and timer options below first if you like.
          </p>

          {overallStats.attempted > 0 && (
            <div className="progress-summary">
              <div className="progress-summary-stats">
                <span className="progress-stat">
                  <strong>{overallStats.attempted}</strong> / {overallStats.total} attempted
                </span>
                <span className="progress-stat correct">
                  <strong>{overallStats.correct}</strong> correct
                </span>
              </div>
              <div className="progress-summary-bar">
                <div
                  className="progress-summary-fill attempted"
                  style={{ width: `${(overallStats.attempted / overallStats.total) * 100}%` }}
                />
                <div
                  className="progress-summary-fill correct"
                  style={{ width: `${(overallStats.correct / overallStats.total) * 100}%` }}
                />
              </div>
              <button type="button" className="clear-progress-btn" onClick={handleClearProgress}>
                Clear progress
              </button>
            </div>
          )}

          <button
            type="button"
            className="test-series-card"
            onClick={() => handleStart(TEST_SERIES_KEY)}
          >
            <div className="test-series-icon">30</div>
            <div className="test-series-content">
              <span className="test-series-title">30 Question Test Series</span>
              <span className="test-series-desc">
                Mock interview test — mixed questions from all {TOPIC_CATEGORIES.length} topics
              </span>
              <span className="test-series-meta">{TEST_SERIES_SIZE} questions · ~15 min</span>
            </div>
            <span className="test-series-arrow">→</span>
          </button>

          <div className="setup-section">
            <h2 className="setup-label">Choose Category</h2>
            <div className="category-grid">
              {Object.entries(CATEGORIES)
                .filter(([key]) => key !== TEST_SERIES_KEY)
                .map(([key, { label, description }]) => {
                const categoryQuestions = getQuestionsByCategory(key);
                const count = categoryQuestions.length;
                const stats = getAttemptStats(
                  progress,
                  categoryQuestions.map((q) => q.id)
                );
                return (
                  <button
                    key={key}
                    type="button"
                    className="category-btn"
                    onClick={() => handleStart(key)}
                    disabled={count === 0}
                  >
                    <span className="category-name">{label}</span>
                    <span className="category-desc">{description}</span>
                    <span className="category-count">
                      {count} questions
                      {stats.attempted > 0 && (
                        <span className="category-progress">
                          {' '}· {stats.attempted} attempted
                          {stats.correct > 0 && (
                            <span className="category-correct">
                              {' '}· {stats.correct} correct
                            </span>
                          )}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="setup-section">
            <h2 className="setup-label">Options</h2>
            <div className="toggle-list">
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={shuffleQuestions}
                  onChange={(e) => setShuffleQuestions(e.target.checked)}
                />
                <span>Shuffle question order</span>
              </label>
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={shuffleOptions}
                  onChange={(e) => setShuffleOptions(e.target.checked)}
                />
                <span>Shuffle answer options</span>
              </label>
              <label className="toggle-item">
                <input
                  type="checkbox"
                  checked={timerEnabled}
                  onChange={(e) => setTimerEnabled(e.target.checked)}
                />
                <span>Timer ({TIMER_SECONDS}s per question)</span>
              </label>
            </div>
          </div>
        </div>
      </div>
      </>
    );
  }

  if (finished) {
    const percentage = Math.round((score / total) * 100);
    const message =
      percentage === 100
        ? 'Perfect score!'
        : percentage >= 70
          ? 'Great job!'
          : percentage >= 40
            ? 'Keep practicing!'
            : 'Review the basics and try again.';

    return (
      <>
        <InstallPWA />
        <div className="app">
        <header className="header header-minimal">
          <div className="header-top">
            <h1>Quiz Complete</h1>
            <HomeButton onClick={handleRestart} />
          </div>
        </header>
        <div className="card result-card">
          <p className="result-category">{CATEGORIES[selectedCategory].label}</p>
          <div className="score-circle">
            <span className="score-value">{score}</span>
            <span className="score-total">/ {total}</span>
          </div>
          <p className="percentage">{percentage}% correct</p>
          <p className="result-message">{message}</p>
          <button className="btn btn-primary" onClick={handleRestart}>
            Try Again
          </button>
        </div>
      </div>
      </>
    );
  }

  const isCorrect = !timedOut && selected === currentQuestion.answer;
  const timerWarning = timerEnabled && timeLeft <= 10;
  const questionProgress = getQuestionProgress(progress, currentQuestion.id);
  const previouslyCorrect = wasAnsweredCorrectly(progress, currentQuestion.id);
  const canSkip = previouslyCorrect && !answered;
  const sessionEntry = sessionAnswers[currentIndex];
  const wasSkipped = Boolean(sessionEntry?.skipped);

  return (
    <>
      <InstallPWA />
      <div className="app">
      <header className="header">
        <div className="header-top">
          <h1>JS Output Quiz</h1>
          <div className="header-actions">
            <span className="category-badge">
              {selectedCategory === TEST_SERIES_KEY
                ? CATEGORIES[TEST_SERIES_KEY].label
                : CATEGORIES[currentQuestion.category].label}
            </span>
            <HomeButton onClick={handleRestart} />
          </div>
        </div>
        <div className="progress-info">
          <span>
            Question {currentIndex + 1} of {total}
            {questionProgress && (
              <span
                className={`attempted-badge ${previouslyCorrect ? 'was-correct' : ''}`}
                title={
                  previouslyCorrect
                    ? 'You answered this correctly before — remembered in local storage'
                    : 'Previously attempted'
                }
              >
                {previouslyCorrect
                  ? ' · ✓ answered correctly before'
                  : ` · attempted ${questionProgress.attempts}x`}
              </span>
            )}
          </span>
          <div className="header-badges">
            {timerEnabled && !canSkip && (
              <span className={`timer-badge ${timerWarning ? 'warning' : ''}`}>
                {formatTime(timeLeft)}
              </span>
            )}
            {canSkip && (
              <span className="timer-badge known">Known</span>
            )}
            <span className="score-badge">Score: {score}</span>
          </div>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
          />
        </div>
        {timerEnabled && !canSkip && (
          <div className="timer-bar">
            <div
              className={`timer-fill ${timerWarning ? 'warning' : ''}`}
              style={{ width: `${(timeLeft / TIMER_SECONDS) * 100}%` }}
            />
          </div>
        )}
      </header>

      <div className="card question-card">
        {selectedCategory === TEST_SERIES_KEY && (
          <span className="topic-tag">{CATEGORIES[currentQuestion.category].label}</span>
        )}
        <p className="question-label">What is the output?</p>
        <div className="code-block-wrapper">
          <div className="code-block-header">
            <span className="code-block-label">JavaScript</span>
            <button
              type="button"
              className={`copy-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopyCode}
              aria-label="Copy code"
            >
              {copied ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="code-block">
            <code>{currentQuestion.code}</code>
          </pre>
        </div>

        <div className="options">
          {currentQuestion.options.map((option, index) => {
            let className = 'option';
            if (selected === index) className += ' selected';
            if (canSkip && index === currentQuestion.answer) {
              className += ' known-correct';
            }
            if (answered) {
              if (index === currentQuestion.answer) className += ' correct';
              else if (selected === index) className += ' wrong';
            }

            return (
              <button
                key={index}
                className={className}
                onClick={() => handleSelect(index)}
                disabled={answered}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            );
          })}
        </div>

        {canSkip && (
          <div className="known-banner">
            You answered this correctly before. Correct option is preselected — skip or submit again.
          </div>
        )}

        {answered && (
          <>
            <div
              className={`feedback ${timedOut ? 'wrong' : isCorrect ? 'correct' : 'wrong'}`}
            >
              {timedOut
                ? "⏱ Time's up!"
                : wasSkipped
                  ? '↷ Skipped (known correct)'
                  : isCorrect
                    ? '✓ Correct!'
                    : '✗ Incorrect'}
              {(!isCorrect || timedOut) && !wasSkipped && (
                <span>
                  {' '}
                  — Answer:{' '}
                  <strong>{currentQuestion.options[currentQuestion.answer]}</strong>
                </span>
              )}
            </div>

            <div className="explanation-box">
              <span className="concept-tag">{currentQuestion.concept}</span>
              <p className="explanation-text">{currentQuestion.explanation}</p>
              {isCorrect && !timedOut && !wasSkipped && (
                <p className="remembered-note">
                  ✓ Saved as correct — this progress is remembered on this device.
                </p>
              )}
            </div>
          </>
        )}

        <div className="actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            ← Previous
          </button>
          <div className="actions-right">
            {canSkip && (
              <button type="button" className="btn btn-skip" onClick={handleSkip}>
                Skip Question →
              </button>
            )}
            {!answered ? (
              <button
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={selected === null}
              >
                Submit Answer
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleNext}>
                {currentIndex + 1 >= total ? 'See Results' : 'Next Question →'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default App;
