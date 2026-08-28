const menuToggle = document.querySelector('[data-menu-toggle]');
const navLinks = document.querySelector('[data-nav-links]');
const currentPage = document.documentElement.dataset.page;

const assistantStylesheet = document.createElement('link');
assistantStylesheet.rel = 'stylesheet';
assistantStylesheet.href = 'assistant.css';
document.head.appendChild(assistantStylesheet);

if (currentPage) {
  document.querySelector(`[data-page-link="${currentPage}"]`)?.classList.add('active');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  menuToggle.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('a[href$=".html"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const destination = link.href;
    if (new URL(destination).origin !== window.location.origin || link.target === '_blank') return;
    event.preventDefault();
    document.body.classList.add('is-leaving');
    window.setTimeout(() => { window.location.href = destination; }, 160);
  });
});

const assistantContext = {
  home: 'Ready to plan your next study session?',
  assessment: 'Need help getting through your assessment?',
  results: 'Would you like me to explain your weak areas?',
  'study-plan': 'Want help adjusting your study plan?',
  dashboard: "Want help with today's study plan?",
  subjects: 'Need help with Probability?',
  progress: 'Want to understand your progress?',
  'ai-tutor': 'Need another way to understand Probability?',
  profile: 'Want help tuning your study preferences?'
};
const assistantReplies = {
  home: 'I can help turn your exam deadline and available time into a focused plan.',
  assessment: 'Take it one question at a time. I can explain a concept without giving away the answer.',
  results: 'Probability and Trigonometry are your best places to focus next based on your current mastery.',
  'study-plan': 'Your plan gives Probability extra time because it is both important and still developing.',
  dashboard: 'Start with Probability today, then use Trigonometry to keep your momentum going.',
  subjects: 'Probability is currently your highest-priority topic at 32% mastery.',
  progress: 'Your Probability performance is moving up. Keep practicing with intermediate problems.',
  'ai-tutor': 'I am already adapting to your Beginner level in Probability.',
  profile: 'Your current 3-hour daily goal and 45-minute sessions give your plan a strong rhythm.'
};

function createAssistant() {
  if (document.querySelector('[data-global-ai]')) return;
  const assistant = document.createElement('aside');
  assistant.className = 'sp-ai-window';
  assistant.setAttribute('data-global-ai', 'window');
  assistant.setAttribute('aria-hidden', 'true');
  assistant.innerHTML = `<div class="sp-ai-header"><div class="sp-ai-identity"><span class="sp-ai-orb">AI</span><div><strong>StudyPilot AI</strong><small>Your personal study assistant</small></div></div><button class="sp-ai-close" type="button" aria-label="Close StudyPilot AI">&times;</button></div><div class="sp-ai-context"><span>${assistantContext[currentPage] || assistantContext.home}</span></div><div class="sp-ai-messages" data-ai-messages><p class="sp-ai-prompt">Context: ${currentPage === 'subjects' ? 'Mathematics / Probability' : currentPage || 'StudyPilot'}</p><div class="sp-ai-message sp-ai-message--user"><span class="sp-ai-avatar sp-ai-avatar--user">AM</span><div class="sp-ai-bubble">What should I study today?</div></div><div class="sp-ai-message"><span class="sp-ai-avatar">AI</span><div class="sp-ai-bubble">Based on your current preparation, I recommend starting with Probability.<button class="sp-ai-speak" type="button" data-speak>Read aloud</button></div></div></div><p class="sp-ai-unsupported" data-ai-unsupported hidden>Voice input isn't supported in this browser.</p><form class="sp-ai-composer" data-ai-form><input type="text" placeholder="Ask me anything..." aria-label="Ask StudyPilot AI"><button class="sp-ai-mic" type="button" data-ai-mic aria-label="Start voice input">Mic</button><button class="sp-ai-stop" type="button" data-ai-stop aria-label="Stop listening">Stop</button><button class="sp-ai-send" type="submit">Send</button></form>`;
  const launcher = document.createElement('button');
  launcher.className = 'sp-ai-launcher';
  launcher.type = 'button';
  launcher.setAttribute('aria-label', 'Open StudyPilot AI');
  launcher.innerHTML = '<span class="sp-ai-launcher-mark">AI</span>';
  document.body.append(assistant, launcher);

  const messages = assistant.querySelector('[data-ai-messages]');
  const input = assistant.querySelector('input');
  const unsupported = assistant.querySelector('[data-ai-unsupported]');
  const mic = assistant.querySelector('[data-ai-mic]');
  const stop = assistant.querySelector('[data-ai-stop]');
  let recognition = null;
  const open = () => { assistant.classList.add('is-open'); assistant.setAttribute('aria-hidden', 'false'); input.focus(); };
  launcher.addEventListener('click', open);
  assistant.querySelector('.sp-ai-close').addEventListener('click', () => { assistant.classList.remove('is-open'); assistant.setAttribute('aria-hidden', 'true'); });

  const speak = (text) => { if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); window.speechSynthesis.speak(new SpeechSynthesisUtterance(text)); } };
  const addResponse = (text) => {
    const typing = document.createElement('div');
    typing.className = 'sp-ai-message';
    typing.innerHTML = '<span class="sp-ai-avatar">AI</span><div class="sp-ai-bubble sp-ai-typing"><i></i><i></i><i></i></div>';
    messages.appendChild(typing); messages.scrollTop = messages.scrollHeight;
    window.setTimeout(() => { typing.querySelector('.sp-ai-bubble').className = 'sp-ai-bubble'; typing.querySelector('.sp-ai-bubble').innerHTML = `${text}<button class="sp-ai-speak" type="button" data-speak>Read aloud</button>`; typing.querySelector('[data-speak]').addEventListener('click', () => speak(text)); messages.scrollTop = messages.scrollHeight; }, 700);
  };
  assistant.querySelector('[data-speak]').addEventListener('click', () => speak('Based on your current preparation, I recommend starting with Probability.'));
  assistant.querySelector('[data-ai-form]').addEventListener('submit', (event) => { event.preventDefault(); const value = input.value.trim(); if (!value) return; const userMessage = document.createElement('div'); userMessage.className = 'sp-ai-message sp-ai-message--user'; userMessage.innerHTML = `<span class="sp-ai-avatar sp-ai-avatar--user">AM</span><div class="sp-ai-bubble">${value}</div>`; messages.appendChild(userMessage); input.value = ''; addResponse(assistantReplies[currentPage] || assistantReplies.home); });
  const stopListening = () => { recognition?.stop(); mic.classList.remove('is-listening'); mic.textContent = 'Mic'; stop.classList.remove('is-visible'); };
  mic.addEventListener('click', () => { const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition; if (!Recognition) { unsupported.hidden = false; return; } if (mic.classList.contains('is-listening')) { stopListening(); return; } recognition = new Recognition(); recognition.lang = 'en-US'; recognition.interimResults = false; recognition.onstart = () => { mic.classList.add('is-listening'); mic.textContent = 'Listening...'; stop.classList.add('is-visible'); unsupported.hidden = true; }; recognition.onresult = (event) => { input.value = event.results[0][0].transcript; }; recognition.onerror = () => { unsupported.hidden = false; stopListening(); }; recognition.onend = stopListening; recognition.start(); });
  stop.addEventListener('click', stopListening);
}
createAssistant();
