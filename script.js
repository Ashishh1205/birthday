const letters = {
  'letter-1': {
    title: 'When you miss me',
    text: 'I hope this reminds you that you are loved in the loud moments, the quiet moments, and every tiny second in between. Happy birthday, beautiful.'
  },
  'letter-2': {
    title: 'A tiny midnight note',
    text: 'If the moon could talk, I would ask it to tell you how proud I am of you and how lucky I feel to be part of your story.'
  },
  'letter-3': {
    title: 'Birthday promise',
    text: 'I promise to keep choosing you, celebrating you, and turning ordinary days into memories worth saving.'
  }
};

const modal = document.querySelector('#letterModal');
const letterTitle = document.querySelector('#letterTitle');
const letterText = document.querySelector('#letterText');
const glow = document.querySelector('.cursor-glow');
const flame = document.querySelector('.flame');

document.addEventListener('pointermove', (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

document.querySelectorAll('[data-open-letter]').forEach((button) => {
  button.addEventListener('click', () => {
    const letter = letters[button.dataset.openLetter];
    letterTitle.textContent = letter.title;
    letterText.textContent = letter.text;
    modal.showModal();
    burstHearts(button.getBoundingClientRect().left + button.offsetWidth / 2, button.getBoundingClientRect().top + 20);
  });
});

document.querySelector('.close-modal').addEventListener('click', () => modal.close());

document.querySelector('#wishButton').addEventListener('click', () => {
  flame.classList.add('out');
  launchConfetti(36);
  setTimeout(() => flame.classList.remove('out'), 1800);
});

document.querySelector('#confettiButton').addEventListener('click', () => launchConfetti(60));

function burstHearts(x, y) {
  for (let index = 0; index < 12; index += 1) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.textContent = ['♡', '💗', '✨'][index % 3];
    heart.style.left = `${x + Math.random() * 80 - 40}px`;
    heart.style.top = `${y + Math.random() * 40}px`;
    heart.style.fontSize = `${18 + Math.random() * 22}px`;
    document.body.append(heart);
    setTimeout(() => heart.remove(), 1400);
  }
}

function launchConfetti(amount) {
  for (let index = 0; index < amount; index += 1) {
    setTimeout(() => {
      const confetti = document.createElement('span');
      confetti.className = 'heart';
      confetti.textContent = ['✦', '♡', '❀', '✧'][index % 4];
      confetti.style.left = `${Math.random() * innerWidth}px`;
      confetti.style.top = `${innerHeight - 40}px`;
      confetti.style.color = ['#f7a9bd', '#d8a958', '#8f5268', '#ffffff'][index % 4];
      confetti.style.fontSize = `${16 + Math.random() * 18}px`;
      document.body.append(confetti);
      setTimeout(() => confetti.remove(), 1400);
    }, index * 18);
  }
}
