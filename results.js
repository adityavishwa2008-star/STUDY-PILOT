const scoreElement = document.querySelector('[data-score]');
const scoreRing = document.querySelector('[data-score-ring]');
const savedAssessment = JSON.parse(localStorage.getItem('studyPilotAssessment') || 'null');
const targetScore = 62;
const ringLength = 2 * Math.PI * 48;

if (scoreRing) {
  scoreRing.style.strokeDasharray = String(ringLength);
  scoreRing.style.strokeDashoffset = String(ringLength);
  requestAnimationFrame(() => {
    scoreRing.style.strokeDashoffset = String(ringLength - (ringLength * targetScore) / 100);
  });
}

if (scoreElement) {
  const startedAt = performance.now();
  const animateScore = (now) => {
    const progress = Math.min((now - startedAt) / 1100, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    scoreElement.textContent = String(Math.round(targetScore * eased));
    if (progress < 1) requestAnimationFrame(animateScore);
  };
  requestAnimationFrame(animateScore);
}
