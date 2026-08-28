const profileForm = document.querySelector('[data-profile-form]');
const feedback = document.querySelector('[data-form-feedback]');
const updated = document.querySelector('[data-profile-updated]');
const savedProfile = JSON.parse(localStorage.getItem('studyPilotProfile') || 'null');

if (savedProfile) {
  Object.entries(savedProfile).forEach(([name, value]) => {
    const field = profileForm.elements[name];
    if (!field) return;
    if (field.type === 'checkbox') field.checked = value;
    else if (typeof value === 'string') field.value = value;
  });
}

profileForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(profileForm).entries());
  ['reminders', 'recommendations', 'voice', 'darkMode'].forEach((name) => { data[name] = profileForm.elements[name].checked; });
  data.subjects = [...profileForm.querySelectorAll('input[name="subject"]:checked')].map((field) => field.value);
  localStorage.setItem('studyPilotProfile', JSON.stringify(data));
  feedback.textContent = 'Changes saved locally.';
  updated.textContent = 'Saved just now';
  window.setTimeout(() => { feedback.textContent = ''; }, 3000);
});

document.querySelector('[data-reset-assessment]').addEventListener('click', () => {
  localStorage.removeItem('studyPilotAssessment');
  feedback.textContent = 'Assessment reset. Returning to your starting point.';
  window.setTimeout(() => { window.location.href = 'assessment.html'; }, 650);
});
