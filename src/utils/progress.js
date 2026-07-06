const STORAGE_KEY = 'js-quiz-progress';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota / private mode errors
  }
}

export function recordAttempt(progress, questionId, { correct, timedOut = false }) {
  const id = String(questionId);
  const existing = progress[id] || { attempts: 0, correct: false };

  const updated = {
    ...progress,
    [id]: {
      attempts: existing.attempts + 1,
      correct: existing.correct || correct,
      lastCorrect: correct,
      timedOut: timedOut && !correct,
      lastAttempted: new Date().toISOString(),
    },
  };

  saveProgress(updated);
  return updated;
}

export function getAttemptStats(progress, questionIds) {
  const attempted = questionIds.filter((id) => progress[String(id)]);
  const correct = attempted.filter((id) => progress[String(id)].correct);
  return {
    attempted: attempted.length,
    correct: correct.length,
    total: questionIds.length,
  };
}

export function clearProgress() {
  localStorage.removeItem(STORAGE_KEY);
  return {};
}
