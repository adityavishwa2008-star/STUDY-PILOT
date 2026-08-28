const topicsBySubject = {
  Mathematics: [
    ['Algebra', 80, 'low', 'in-progress'], ['Calculus', 58, 'medium', 'in-progress'], ['Probability', 32, 'high', 'weak'], ['Geometry', 60, 'medium', 'in-progress'], ['Matrices', 82, 'low', 'completed']
  ],
  Physics: [['Kinematics', 74, 'low', 'completed'], ['Energy', 66, 'medium', 'in-progress'], ['Waves', 51, 'high', 'weak'], ['Electricity', 71, 'medium', 'in-progress'], ['Forces', 88, 'low', 'completed']],
  Chemistry: [['Atomic Structure', 62, 'medium', 'in-progress'], ['Acids and Bases', 48, 'high', 'weak'], ['Chemical Bonding', 57, 'medium', 'in-progress'], ['Organic Chemistry', 44, 'high', 'weak'], ['Periodic Table', 78, 'low', 'completed']],
  English: [['Grammar', 88, 'low', 'completed'], ['Reading Comprehension', 76, 'low', 'completed'], ['Vocabulary', 72, 'medium', 'in-progress'], ['Literary Devices', 81, 'low', 'completed'], ['Writing', 64, 'medium', 'in-progress']]
};
const priorityLabels = { high: 'High priority', medium: 'Medium priority', low: 'Low priority' };
let selectedSubject = 'Mathematics';
let activeFilter = 'all';
const topicGrid = document.querySelector('[data-topic-grid]');
const emptyState = document.querySelector('[data-empty-state]');
const search = document.querySelector('[data-topic-search]');

function renderTopics() {
  const query = search.value.trim().toLowerCase();
  const topics = topicsBySubject[selectedSubject].filter(([name, , priority, status]) => {
    const matchesSearch = name.toLowerCase().includes(query);
    const matchesFilter = activeFilter === 'all' || status === activeFilter;
    return matchesSearch && matchesFilter;
  });
  topicGrid.innerHTML = topics.map(([name, score, priority, status], index) => `<article class="topic-card topic-card--${priority}"><div class="topic-card-top"><span class="topic-number">${String(index + 1).padStart(2, '0')}</span><span class="topic-priority topic-priority--${priority}">${priorityLabels[priority]}</span></div><div class="topic-title-row"><h3>${name}</h3><strong>${score}<small>%</small></strong></div><div class="topic-progress"><i style="--value:${score}%"></i></div><span class="topic-status">${status === 'completed' ? 'Mastered recently' : status === 'in-progress' ? 'In progress' : 'Needs your attention'}</span><div class="topic-actions"><button type="button" data-topic-action="study" data-topic="${name}">Study</button><button type="button" data-topic-action="practice" data-topic="${name}">Practice</button><button class="ask-ai-button" type="button" data-topic-action="ask" data-topic="${name}">Ask AI <span>&rarr;</span></button></div></article>`).join('');
  emptyState.classList.toggle('is-visible', topics.length === 0);
  topicGrid.classList.toggle('is-empty', topics.length === 0);
  topicGrid.querySelectorAll('[data-topic-action]').forEach((button) => button.addEventListener('click', handleTopicAction));
}
function handleTopicAction(event) {
  const button = event.currentTarget;
  if (button.dataset.topicAction === 'ask') openChat(button.dataset.topic);
  else { button.classList.add('is-complete'); button.textContent = button.dataset.topicAction === 'study' ? 'Studying' : 'Practice queued'; }
}
function openChat(topic) {
  document.querySelector('[data-chat-topic]').textContent = topic;
  document.querySelector('[data-ai-chat]').classList.add('is-open');
  document.querySelector('[data-ai-chat]').setAttribute('aria-hidden', 'false');
  document.querySelector('.chat-form input').focus();
}
document.querySelectorAll('[data-subject-select]').forEach((button) => button.addEventListener('click', () => { selectedSubject = button.dataset.subjectSelect; document.querySelectorAll('[data-subject-select]').forEach((item) => item.classList.toggle('is-selected', item === button)); document.querySelector('[data-selected-subject]').textContent = selectedSubject; renderTopics(); }));
document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => { activeFilter = button.dataset.filter; document.querySelectorAll('[data-filter]').forEach((item) => item.classList.toggle('is-active', item === button)); renderTopics(); }));
search.addEventListener('input', renderTopics);
document.querySelector('[data-chat-close]').addEventListener('click', () => { document.querySelector('[data-ai-chat]').classList.remove('is-open'); document.querySelector('[data-ai-chat]').setAttribute('aria-hidden', 'true'); });
document.querySelector('[data-chat-form]').addEventListener('submit', (event) => { event.preventDefault(); const input = event.currentTarget.querySelector('input'); if (input.value.trim()) { input.value = ''; input.placeholder = 'Question sent to StudyPilot AI'; } });
renderTopics();
