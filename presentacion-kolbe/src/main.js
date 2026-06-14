const narrowScreen = window.matchMedia('(max-width: 700px)').matches;

const deck = new Reveal({
  hash: true,
  controls: false,
  progress: true,
  center: true,
  transition: 'fade',
  backgroundTransition: 'fade',
  autoAnimateDuration: 0.9,
  width: narrowScreen ? 390 : 1280,
  height: narrowScreen ? 844 : 720,
  margin: narrowScreen ? 0.02 : 0.04,
  plugins: [RevealNotes],
});

deck.initialize();

const timer = document.querySelector('#timer .timer-label');
const timerBar = document.querySelector('#timer .timer-bar span');
const totalSeconds = 180;
let startTime = null;
let running = false;

function formatRemaining(seconds) {
  const safe = Math.max(0, seconds);
  const minutes = Math.floor(safe / 60).toString().padStart(2, '0');
  const secs = Math.floor(safe % 60).toString().padStart(2, '0');
  return `${minutes}:${secs}`;
}

function tick(now) {
  if (!running) return;
  if (!startTime) startTime = now;
  const elapsed = (now - startTime) / 1000;
  const remaining = totalSeconds - elapsed;
  timer.textContent = formatRemaining(remaining);
  timerBar.style.transform = `scaleX(${Math.max(0, remaining / totalSeconds)})`;
  requestAnimationFrame(tick);
}

function startTimer() {
  if (running) return;
  running = true;
  requestAnimationFrame(tick);
}

window.addEventListener('keydown', (event) => {
  if (event.key.toLowerCase() === 't') {
    startTime = null;
    timer.textContent = '03:00';
    timerBar.style.transform = 'scaleX(1)';
    running = false;
    startTimer();
  }
});

deck.on('slidechanged', startTimer);
deck.on('ready', () => {
  document.body.classList.add('ready');
});
