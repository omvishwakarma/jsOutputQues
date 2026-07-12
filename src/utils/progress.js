const STORAGE_KEY = 'js-quiz-progress';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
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
  const existing = progress[id] || {
    attempts: 0,
    correct: false,
    correctCount: 0,
  };

  // Once correct, always stay correct — never overwrite with a later wrong answer
  const everCorrect = Boolean(existing.correct) || Boolean(correct);

  const updated = {
    ...progress,
    [id]: {
      attempts: (existing.attempts || 0) + 1,
      correct: everCorrect,
      correctCount: (existing.correctCount || 0) + (correct ? 1 : 0),
      lastCorrect: Boolean(correct),
      timedOut: Boolean(timedOut) && !correct,
      lastAttempted: new Date().toISOString(),
      ...(everCorrect && !existing.firstCorrectAt
        ? { firstCorrectAt: new Date().toISOString() }
        : existing.firstCorrectAt
          ? { firstCorrectAt: existing.firstCorrectAt }
          : {}),
    },
  };

  saveProgress(updated);
  return updated;
}

export function wasAnsweredCorrectly(progress, questionId) {
  return Boolean(progress[String(questionId)]?.correct);
}

export function getQuestionProgress(progress, questionId) {
  return progress[String(questionId)] || null;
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
