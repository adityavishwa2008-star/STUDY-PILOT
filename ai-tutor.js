const responseCopy = {
  simpler: 'Think of it as a smaller question inside a bigger one: once we know one event happened, how likely is the other event now?',
  example: 'Imagine a bag with 3 blue and 2 red marbles. If the first marble was blue and we do not replace it, the odds for the next draw change. That changed chance is conditional probability.',
  practice: 'Practice question: A card is drawn from a deck. Given that it is a face card, what is the probability that it is a King? Take a guess and I will guide you.',
  steps: 'Step 1: Name the event you want. Step 2: Name what you already know. Step 3: Count outcomes that fit the known condition. Step 4: Divide the matching outcomes by all outcomes under that condition.'
};
const conversation = document.querySelector('[data-conversation]');
const form = document.querySelector('[data-tutor-form]');
const input = form.querySelector('input');
function addAiMessage(text) {
  const message = document.createElement('div');
  message.className = 'message message--ai message--new';
  message.innerHTML = `<span class="message-avatar ai-avatar">AI</span><div><span class="message-label">StudyPilot AI · now</span><div class="ai-response"><p>${text}</p></div></div>`;
  conversation.appendChild(message);
  conversation.scrollTop = conversation.scrollHeight;
}
function addStudentMessage(text) {
  const message = document.createElement('div');
  message.className = 'message message--student message--new';
  message.innerHTML = `<span class="message-avatar student-avatar">AM</span><div><span class="message-label">You · now</span><p>${text}</p></div>`;
  conversation.appendChild(message);
  conversation.scrollTop = conversation.scrollHeight;
}
document.querySelectorAll('[data-response]').forEach((button) => button.addEventListener('click', () => { addAiMessage(responseCopy[button.dataset.response]); }));
form.addEventListener('submit', (event) => { event.preventDefault(); const question = input.value.trim(); if (!question) return; addStudentMessage(question); input.value = ''; window.setTimeout(() => addAiMessage('I will connect that to your Probability foundation and guide you one step at a time.'), 450); });
document.querySelector('.mic-button').addEventListener('click', (event) => { event.currentTarget.classList.toggle('is-listening'); event.currentTarget.textContent = event.currentTarget.classList.contains('is-listening') ? 'Listening' : 'Mic'; });
document.querySelector('[data-add-plan]').addEventListener('click', (event) => { localStorage.setItem('studyPilotPlanAddition', JSON.stringify({ topic: 'Probability', subject: 'Mathematics', addedAt: new Date().toISOString(), source: 'ai-tutor' })); event.currentTarget.classList.add('is-added'); event.currentTarget.innerHTML = 'Added to My Study Plan <span>✓</span>'; document.querySelector('[data-plan-added]').classList.add('is-visible'); });
