const planDays = [
  { focus: 'Priority reset', tasks: [['Probability', 'Mathematics', '60 minutes', 'Concept + Practice', 'high'], ['Trigonometry', 'Mathematics', '45 minutes', 'Problem Solving', 'high'], ['Matrices', 'Mathematics', '30 minutes', 'Revision', 'low']] },
  { focus: 'Build the base', tasks: [['Probability', 'Mathematics', '60 minutes', 'Worked examples', 'high'], ['Kinematics', 'Physics', '45 minutes', 'Concept review', 'medium'], ['Grammar', 'English', '30 minutes', 'Quick practice', 'low']] },
  { focus: 'Connect concepts', tasks: [['Trigonometry', 'Mathematics', '60 minutes', 'Problem Solving', 'high'], ['Atomic Structure', 'Chemistry', '45 minutes', 'Active recall', 'medium'], ['Matrices', 'Mathematics', '30 minutes', 'Revision', 'low']] },
  { focus: 'Practice under pressure', tasks: [['Probability', 'Mathematics', '75 minutes', 'Timed practice', 'high'], ['Energy', 'Physics', '45 minutes', 'Problem Solving', 'medium'], ['Vocabulary', 'English', '30 minutes', 'Retrieval', 'low']] },
  { focus: 'Strengthen recall', tasks: [['Organic Chemistry', 'Chemistry', '60 minutes', 'Concept + Practice', 'high'], ['Calculus', 'Mathematics', '45 minutes', 'Worked examples', 'medium'], ['Reading Comprehension', 'English', '30 minutes', 'Practice set', 'low']] },
  { focus: 'Midpoint check', tasks: [['Trigonometry', 'Mathematics', '60 minutes', 'Mixed questions', 'high'], ['Waves', 'Physics', '45 minutes', 'Concept review', 'medium'], ['Matrices', 'Mathematics', '30 minutes', 'Revision', 'low']] },
  { focus: 'Review and reset', tasks: [['Probability', 'Mathematics', '60 minutes', 'Error log review', 'high'], ['Acids and Bases', 'Chemistry', '45 minutes', 'Problem Solving', 'medium'], ['Writing', 'English', '30 minutes', 'Short response', 'low']] },
  { focus: 'Raise the floor', tasks: [['Calculus', 'Mathematics', '60 minutes', 'Problem Solving', 'high'], ['Electricity', 'Physics', '45 minutes', 'Formula practice', 'medium'], ['Grammar', 'English', '30 minutes', 'Quick practice', 'low']] },
  { focus: 'Exam patterns', tasks: [['Probability', 'Mathematics', '75 minutes', 'Timed practice', 'high'], ['Chemical Bonding', 'Chemistry', '45 minutes', 'Concept + Practice', 'medium'], ['Vocabulary', 'English', '30 minutes', 'Retrieval', 'low']] },
  { focus: 'Close the gaps', tasks: [['Trigonometry', 'Mathematics', '60 minutes', 'Targeted drills', 'high'], ['Forces', 'Physics', '45 minutes', 'Problem Solving', 'medium'], ['Matrices', 'Mathematics', '30 minutes', 'Revision', 'low']] },
  { focus: 'Confidence round', tasks: [['Organic Chemistry', 'Chemistry', '60 minutes', 'Reaction maps', 'high'], ['Calculus', 'Mathematics', '45 minutes', 'Mixed questions', 'medium'], ['Reading Comprehension', 'English', '30 minutes', 'Practice set', 'low']] },
  { focus: 'Full-scope review', tasks: [['Probability', 'Mathematics', '60 minutes', 'Mock section', 'high'], ['Kinematics', 'Physics', '45 minutes', 'Timed practice', 'medium'], ['Writing', 'English', '30 minutes', 'Short response', 'low']] },
  { focus: 'Final tune-up', tasks: [['Trigonometry', 'Mathematics', '60 minutes', 'Error log review', 'high'], ['Periodic Table', 'Chemistry', '45 minutes', 'Active recall', 'medium'], ['Matrices', 'Mathematics', '30 minutes', 'Revision', 'low']] },
  { focus: 'Ready day', tasks: [['Probability', 'Mathematics', '60 minutes', 'Light review', 'high'], ['Calculus', 'Mathematics', '45 minutes', 'Confidence set', 'medium'], ['All topics', 'NDA Mathematics', '30 minutes', 'Final scan', 'low']] }
];

const timeline = document.querySelector('[data-timeline]');
const priorityNames = { high: 'High priority', medium: 'Medium priority', low: 'Low priority' };
const taskMarkup = (task) => `<div class="task-row"><div class="task-topic"><span class="task-symbol">${task[0].slice(0, 1)}</span><div><strong>${task[0]}</strong><span>${task[1]}</span></div></div><span class="task-duration">${task[2]}</span><span class="task-type">${task[3]}</span><span class="task-priority task-priority--${task[4]}">${priorityNames[task[4]]}</span><button class="start-task" type="button" data-start-task>Start <span>&rarr;</span></button></div>`;

timeline.innerHTML = planDays.map((day, index) => `<details class="day-block" ${index === 0 ? 'open' : ''}><summary><span class="day-number">${String(index + 1).padStart(2, '0')}</span><span class="day-label">Day ${index + 1}<small>${day.focus}</small></span><span class="day-total">${day.tasks.reduce((total, task) => total + Number.parseInt(task[2], 10), 0)} min</span><span class="day-chevron">+</span></summary><div class="day-tasks">${day.tasks.map(taskMarkup).join('')}</div></details>`).join('');

document.querySelectorAll('[data-start-task]').forEach((button) => button.addEventListener('click', () => { button.classList.add('is-started'); button.innerHTML = 'Queued <span>✓</span>'; }));

document.querySelector('[data-view-update]').addEventListener('click', (event) => {
  const button = event.currentTarget;
  document.querySelector('.update-card').classList.add('is-updated');
  document.querySelector('[data-old-duration]').classList.add('is-replaced');
  document.querySelector('[data-new-duration]').classList.add('is-visible');
  document.querySelector('[data-update-confirmation]').classList.add('is-visible');
  button.textContent = 'Update applied';
  button.disabled = true;
});

document.querySelector('[data-adjust-plan]').addEventListener('click', () => { document.querySelector('[data-action-feedback]').textContent = 'Plan controls are ready to personalize.'; });
document.querySelector('[data-regenerate-plan]').addEventListener('click', () => { document.querySelector('[data-action-feedback]').textContent = 'Your plan has been refreshed around your priorities.'; });
