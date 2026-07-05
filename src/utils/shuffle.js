export function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function shuffleQuestionOptions(question) {
  const indexed = question.options.map((text, index) => ({ text, index }));
  const shuffled = shuffleArray(indexed);
  return {
    ...question,
    options: shuffled.map((o) => o.text),
    answer: shuffled.findIndex((o) => o.index === question.answer),
  };
}

export function prepareQuiz(questions, { shuffleQuestions, shuffleOptions }) {
  let prepared = shuffleQuestions ? shuffleArray(questions) : [...questions];
  if (shuffleOptions) {
    prepared = prepared.map(shuffleQuestionOptions);
  }
  return prepared;
}
