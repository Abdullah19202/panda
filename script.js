const questionBox = document.getElementById('questionBox');
const introText = document.getElementById('introText');
const yesBtn = document.getElementById('yesBtn');
const thinkBtn = document.getElementById('thinkBtn');
const resultCard = document.getElementById('resultCard');
const fullRequestBtn = document.getElementById('fullRequestBtn');
const overlay = document.getElementById('overlay');
const musicToggle = document.getElementById('musicToggle');
const tinyMessages = document.getElementById('tinyMessages');
const floatingLayer = document.getElementById('floatingLayer');
const finalYesBtn = document.getElementById('finalYesBtn');
const finalCourseBtn = document.getElementById('finalCourseBtn');
const statusNote = document.getElementById('statusNote');

let thinkAttempts = 0;
let isMusicOn = false;
let audioContext;
let oscillator;
let gainNode;
let messageTimer;

const mainQuestion = [
  'Can I have some of your',
  '❤️ Love',
  '🤗 Hugs',
  '💋 Kisses?'
];

const tinyMessagesList = [
  'Panda detected 🐼❤️',
  'Sending hugs... 🤗',
  'Kiss request pending... 💋',
  'Love level: MAXIMUM ❤️',
  'Warning: Too much cuteness detected 🥹',
  'Your Panda privileges have been activated 🐼'
];

function typeWriter(lines, callback) {
  let index = 0;
  let lineIndex = 0;
  questionBox.textContent = '';

  function addLine() {
    if (lineIndex >= lines.length) {
      if (callback) callback();
      return;
    }

    const line = lines[lineIndex];
    let charIndex = 0;
    const currentLine = document.createElement('div');
    currentLine.className = 'type-line';
    questionBox.appendChild(currentLine);

    const tick = () => {
      if (charIndex < line.length) {
        currentLine.textContent += line.charAt(charIndex);
        charIndex += 1;
        setTimeout(tick, 28);
      } else {
        lineIndex += 1;
        setTimeout(addLine, 230);
      }
    };

    tick();
  }

  addLine();
}

function revealQuestion() {
  introText.textContent = 'I have a very important question for you...';
  typeWriter(mainQuestion, () => {
    statusNote.textContent = 'Your answer matters a lot, Panda 💕';
  });
}

function createHeartBurst(x, y, amount = 18) {
  for (let i = 0; i < amount; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'heart-piece';
    heart.textContent = i % 2 === 0 ? '💗' : '💖';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.animationDelay = `${Math.random() * 0.15}s`;
    heart.style.transform = `rotate(${Math.random() * 360}deg)`;
    floatingLayer.appendChild(heart);

    setTimeout(() => heart.remove(), 2800);
  }
}

function createSparkleBurst(x, y) {
  for (let i = 0; i < 10; i += 1) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle-piece';
    sparkle.textContent = '✨';
    sparkle.style.left = `${x + Math.random() * 20 - 10}px`;
    sparkle.style.top = `${y + Math.random() * 20 - 10}px`;
    floatingLayer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 2200);
  }
}

function celebrate(x = window.innerWidth / 2, y = window.innerHeight / 2) {
  createHeartBurst(x, y, 25);
  createSparkleBurst(x, y);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  for (let i = 0; i < 5; i += 1) {
    setTimeout(() => createHeartBurst(Math.random() * window.innerWidth, Math.random() * window.innerHeight, 10), i * 150);
  }
}

function showSuccessSequence() {
  resultCard.hidden = false;
  resultCard.classList.add('is-visible');
  introText.textContent = 'YAYYYYY! 🥹❤️';
  questionBox.innerHTML = '<p>I knew my Panda couldn\'t resist me. 🐼❤️</p>';
  statusNote.textContent = 'A little extra romance is on the way ✨';
  celebrate();
}

function showFinalCelebration() {
  overlay.hidden = false;
  setTimeout(() => {
    overlay.classList.add('is-visible');
  }, 20);
  celebrate(window.innerWidth / 2, window.innerHeight / 2);
}

function closeOverlay() {
  overlay.hidden = true;
  overlay.classList.remove('is-visible');
}

function setupTinyMessages() {
  const showRandomMessage = () => {
    tinyMessages.innerHTML = '';
    const randomMessage = tinyMessagesList[Math.floor(Math.random() * tinyMessagesList.length)];
    const tag = document.createElement('span');
    tag.textContent = randomMessage;
    tinyMessages.appendChild(tag);
  };

  showRandomMessage();
  messageTimer = setInterval(showRandomMessage, 2600);
}

function moveThinkButton() {
  const padding = 16;
  const buttonWidth = thinkBtn.offsetWidth || 180;
  const buttonHeight = thinkBtn.offsetHeight || 54;
  const maxX = window.innerWidth - buttonWidth - padding;
  const maxY = window.innerHeight - buttonHeight - padding;
  const nextX = Math.random() * maxX;
  const nextY = Math.random() * maxY;
  thinkBtn.style.position = 'fixed';
  thinkBtn.style.left = `${nextX}px`;
  thinkBtn.style.top = `${nextY}px`;
  thinkBtn.style.zIndex = '25';
}

function handleThinkButton() {
  if (thinkAttempts < 2) {
    thinkAttempts += 1;
    moveThinkButton();
    statusNote.textContent = 'You are very sneaky, Panda 😏';
    return;
  }

  if (thinkAttempts === 2) {
    thinkAttempts += 1;
    thinkBtn.textContent = 'Nice try 😭❤️';
    moveThinkButton();
    statusNote.textContent = 'Almost there...';
    return;
  }

  thinkAttempts += 1;
  thinkBtn.textContent = 'Okay okay... YES ❤️';
  moveThinkButton();
  statusNote.textContent = 'The cuteness won 😭❤️';
}

function animateCounters() {
  const counters = document.querySelectorAll('.counter-number');
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const duration = 1200;
    const startTime = performance.now();

    const update = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      counter.textContent = value === target && target === 999 ? '∞' : `${value}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  });
}

function observeReveals() {
  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        if (entry.target.id === 'counterSection') {
          animateCounters();
        }
      }
    });
  }, { threshold: 0.2 });

  revealItems.forEach((item) => observer.observe(item));
}

function startMusic() {
  if (isMusicOn) return;
  if (!window.AudioContext && !window.webkitAudioContext) return;

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  audioContext = new AudioCtx();
  oscillator = audioContext.createOscillator();
  gainNode = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = 392;
  gainNode.gain.value = 0.0001;
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start();
  gainNode.gain.exponentialRampToValueAtTime(0.035, audioContext.currentTime + 0.5);
  oscillator.frequency.setValueAtTime(392, audioContext.currentTime);
  oscillator.frequency.linearRampToValueAtTime(523, audioContext.currentTime + 1.2);
  oscillator.frequency.linearRampToValueAtTime(659, audioContext.currentTime + 2.4);
  oscillator.frequency.linearRampToValueAtTime(587, audioContext.currentTime + 3.6);
  oscillator.frequency.linearRampToValueAtTime(523, audioContext.currentTime + 4.8);
  isMusicOn = true;
  musicToggle.setAttribute('aria-pressed', 'true');
  musicToggle.classList.add('is-on');
  musicToggle.querySelector('.music-label').textContent = 'Music on';
}

function stopMusic() {
  if (!audioContext) return;
  gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.35);
  setTimeout(() => {
    oscillator.stop();
    audioContext.close();
    isMusicOn = false;
    musicToggle.setAttribute('aria-pressed', 'false');
    musicToggle.classList.remove('is-on');
    musicToggle.querySelector('.music-label').textContent = 'Music';
  }, 380);
}

yesBtn.addEventListener('click', () => {
  showSuccessSequence();
  celebrate();
});

thinkBtn.addEventListener('click', () => {
  handleThinkButton();
  if (thinkAttempts >= 4) {
    showSuccessSequence();
    celebrate();
  }
});

thinkBtn.addEventListener('mouseenter', moveThinkButton);
thinkBtn.addEventListener('touchstart', (event) => {
  event.preventDefault();
  moveThinkButton();
}, { passive: false });

fullRequestBtn.addEventListener('click', showFinalCelebration);

finalYesBtn.addEventListener('click', showFinalCelebration);
finalCourseBtn.addEventListener('click', showFinalCelebration);

overlay.addEventListener('click', closeOverlay);

musicToggle.addEventListener('click', () => {
  if (isMusicOn) {
    stopMusic();
  } else {
    startMusic();
  }
});

window.addEventListener('resize', moveThinkButton);
window.addEventListener('load', () => {
  setTimeout(revealQuestion, 750);
  setupTinyMessages();
  observeReveals();
  moveThinkButton();
});
