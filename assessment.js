const questions = [
  { subject: 'Mathematics', topic: 'Probability', difficulty: 'Medium', text: 'Two dice are rolled simultaneously. What is the probability of getting a sum of 7?', options: ['1/12', '1/6', '1/4', '1/3'], answer: 1 },
  { subject: 'Physics', topic: 'Kinematics', difficulty: 'Easy', text: 'A car accelerates from rest at 2 m/s² for 5 seconds. What is its final velocity?', options: ['5 m/s', '7 m/s', '10 m/s', '20 m/s'], answer: 2 },
  { subject: 'Chemistry', topic: 'Atomic structure', difficulty: 'Medium', text: 'Which particle determines the atomic number of an element?', options: ['Electron', 'Neutron', 'Proton', 'Photon'], answer: 2 },
  { subject: 'English', topic: 'Grammar', difficulty: 'Easy', text: 'Which sentence uses the correct form of the word?', options: ['Their going to the library.', "They're going to the library.", 'There going to the library.', 'Theyre going to the library.'], answer: 1 },
  { subject: 'Mathematics', topic: 'Trigonometry', difficulty: 'Medium', text: 'What is the value of sin 30 degrees?', options: ['0', '1/2', 'sqrt(2)/2', '1'], answer: 1 },
  { subject: 'Physics', topic: 'Energy', difficulty: 'Medium', text: 'The SI unit of power is:', options: ['Joule', 'Newton', 'Watt', 'Pascal'], answer: 2 },
  { subject: 'Chemistry', topic: 'Acids and bases', difficulty: 'Medium', text: 'A solution with a pH of 3 is best described as:', options: ['Strongly acidic', 'Weakly acidic', 'Neutral', 'Basic'], answer: 0 },
  { subject: 'English', topic: 'Reading comprehension', difficulty: 'Medium', text: 'An author’s central argument is also known as the:', options: ['Setting', 'Thesis', 'Aside', 'Caption'], answer: 1 },
  { subject: 'Mathematics', topic: 'Calculus', difficulty: 'Hard', text: 'What is the derivative of x squared?', options: ['x', '2x', 'x cubed', '2'], answer: 1 },
  { subject: 'Physics', topic: 'Waves', difficulty: 'Medium', text: 'The distance between two consecutive crests is called the:', options: ['Frequency', 'Amplitude', 'Wavelength', 'Period'], answer: 2 },
  { subject: 'Chemistry', topic: 'Chemical bonding', difficulty: 'Medium', text: 'A bond formed by the transfer of electrons is a:', options: ['Covalent bond', 'Ionic bond', 'Metallic bond', 'Hydrogen bond'], answer: 1 },
  { subject: 'English', topic: 'Vocabulary', difficulty: 'Easy', text: 'Which word is closest in meaning to “concise”?', options: ['Lengthy', 'Precise and brief', 'Unclear', 'Emotional'], answer: 1 },
  { subject: 'Mathematics', topic: 'Matrices', difficulty: 'Hard', text: 'A matrix with the same number of rows and columns is called:', options: ['A square matrix', 'A row matrix', 'A null matrix', 'A diagonal vector'], answer: 0 },
  { subject: 'Physics', topic: 'Electricity', difficulty: 'Medium', text: 'Ohm’s law is commonly written as:', options: ['P = IV', 'V = IR', 'F = ma', 'Q = mcT'], answer: 1 },
  { subject: 'Chemistry', topic: 'Organic chemistry', difficulty: 'Medium', text: 'The simplest alkane is:', options: ['Ethane', 'Propane', 'Methane', 'Butane'], answer: 2 },
  { subject: 'English', topic: 'Literary devices', difficulty: 'Medium', text: '“The wind whispered through the trees” is an example of:', options: ['Simile', 'Personification', 'Irony', 'Alliteration'], answer: 1 },
  { subject: 'Mathematics', topic: 'Algebra', difficulty: 'Easy', text: 'If 3x = 18, what is x?', options: ['3', '6', '9', '12'], answer: 1 },
  { subject: 'Physics', topic: 'Forces', difficulty: 'Easy', text: 'Which force pulls objects toward the center of Earth?', options: ['Friction', 'Gravity', 'Tension', 'Buoyancy'], answer: 1 },
  { subject: 'Chemistry', topic: 'Periodic table', difficulty: 'Easy', text: 'Which of these is a noble gas?', options: ['Oxygen', 'Chlorine', 'Neon', 'Sodium'], answer: 2 },
  { subject: 'English', topic: 'Writing', difficulty: 'Medium', text: 'A paragraph should usually begin with a sentence that states its:', options: ['Footnote', 'Main idea', 'Counterpoint only', 'Bibliography'], answer: 1 }
];

const answers = Array(questions.length).fill(null);
let currentIndex = 0;
const elements = {
  card: document.querySelector('[data-question-card]'), number: document.querySelector('[data-question-number]'), label: document.querySelector('[data-question-number-label]'), progress: document.querySelector('[data-progress-bar]'), progressLabel: document.querySelector('[data-progress-label]'), subject: document.querySelector('[data-subject]'), topic: document.querySelector('[data-topic]'), difficulty: document.querySelector('[data-difficulty]'), text: document.querySelector('[data-question-text]'), answerList: document.querySelector('[data-answer-list]'), previous: document.querySelector('[data-previous]'), next: document.querySelector('[data-next]'), skip: document.querySelector('[data-skip]'), saved: document.querySelector('[data-saved-note]')
};

function renderQuestion(direction = 'next') {
  const question = questions[currentIndex];
  elements.card.classList.remove('question-slide-next', 'question-slide-previous');
  void elements.card.offsetWidth;
  elements.card.classList.add(direction === 'previous' ? 'question-slide-previous' : 'question-slide-next');
  elements.number.textContent = currentIndex + 1;
  elements.label.textContent = String(currentIndex + 1).padStart(2, '0');
  elements.progress.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  elements.progressLabel.textContent = `${Math.round(((currentIndex + 1) / questions.length) * 100)}%`;
  elements.subject.textContent = question.subject;
  elements.topic.textContent = question.topic;
  elements.difficulty.textContent = question.difficulty;
  elements.text.textContent = question.text;
  elements.answerList.innerHTML = question.options.map((option, index) => `<button class="answer-option${answers[currentIndex] === index ? ' is-selected' : ''}" type="button" role="radio" aria-checked="${answers[currentIndex] === index}" data-answer="${index}"><span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${option}</span><span class="option-check">✓</span></button>`).join('');
  elements.answerList.querySelectorAll('[data-answer]').forEach((option) => option.addEventListener('click', () => selectAnswer(Number(option.dataset.answer))));
  elements.previous.disabled = currentIndex === 0;
  elements.next.textContent = currentIndex === questions.length - 1 ? 'Analyze My Preparation' : 'Next';
  if (currentIndex === questions.length - 1) elements.next.insertAdjacentHTML('beforeend', '<span class="button-arrow">&rarr;</span>');
  elements.saved.textContent = answers[currentIndex] === null ? 'Answer autosaves as you go' : 'Answer saved';
}

function selectAnswer(index) {
  answers[currentIndex] = index;
  renderQuestion('next');
}
function moveQuestion(direction) {
  if (direction === 'next' && currentIndex < questions.length - 1) currentIndex += 1;
  else if (direction === 'previous' && currentIndex > 0) currentIndex -= 1;
  else return;
  renderQuestion(direction);
}
function finishAssessment() {
  const correct = answers.reduce((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0);
  const answered = answers.filter((answer) => answer !== null).length;
  const subjectStats = questions.reduce((stats, question, index) => {
    if (!stats[question.subject]) stats[question.subject] = { correct: 0, incorrect: 0, topics: [] };
    if (answers[index] === question.answer) stats[question.subject].correct += 1;
    else if (answers[index] !== null) stats[question.subject].incorrect += 1;
    stats[question.subject].topics.push(question.topic);
    return stats;
  }, {});
  localStorage.setItem('studyPilotAssessment', JSON.stringify({ score: Math.round((correct / questions.length) * 100), correctAnswers: correct, incorrectAnswers: answered - correct, answered, totalQuestions: questions.length, subjectStats, completedAt: new Date().toISOString() }));
  window.location.href = 'results.html';
}

elements.previous.addEventListener('click', () => moveQuestion('previous'));
elements.next.addEventListener('click', () => currentIndex === questions.length - 1 ? finishAssessment() : moveQuestion('next'));
elements.skip.addEventListener('click', () => moveQuestion('next'));
renderQuestion();
