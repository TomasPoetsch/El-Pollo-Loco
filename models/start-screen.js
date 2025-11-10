
window.addEventListener('load', () => {
  createStartScreen();
});

function createStartScreen() {
  const startScreen = createContainer();
  const startButton = createButton();
  addHoverEffects(startButton);
  addButtonClick(startButton, startGame);
  startScreen.appendChild(startButton);
  document.body.appendChild(startScreen);
}

function createContainer() {
  const container = document.createElement('div');
  container.id = 'start-screen';
  container.classList.add('start-screen'); 
  return container;
}

function createButton() {
  const btn = document.createElement('button');
  btn.textContent = 'Start';
  btn.classList.add('start-button'); 
  return btn;
}

  function addHoverEffects(btn) {
    btn.addEventListener('mouseenter', () => {
      btn.style.transform = 'scale(1.05)';
      btn.style.boxShadow = '0px 8px 12px rgba(0, 0, 0, 0.4)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'scale(1)';
      btn.style.boxShadow = '0px 4px 6px rgba(0, 0, 0, 0.3)';
    });
  }

function addButtonClick(btn, callback) {
  btn.addEventListener('click', () => {
    callback();
  });
}

function startGame() {
  removeStartScreen();
  createMusic();
  loadGameScript();
  document.addEventListener('keydown', handleMuteToggle);
}

window.startGame = startGame;

function removeStartScreen() {
  const screen = document.getElementById('start-screen');
  if (screen) screen.remove();
}

function createMusic() {
  const music = document.createElement('audio');
  music.id = 'background-music';
  music.src = 'audio/battle-of-the-dragons-8037.mp3';
  music.loop = true;
  music.autoplay = true;
  music.volume = 0.1;
  document.body.appendChild(music);
}

function handleMuteToggle(event) {
  if (event.key === 'm' || event.key === 'M') {
    const music = document.getElementById('background-music');
    if (music) {
      if (music.paused) {
        music.play();
      } else {
        music.pause();
      }
    }
  }
}

function loadGameScript() {
  const script = document.createElement('script');
  script.src = 'js/game.js';
  script.onload = () => { if (typeof init === 'function') init(); };
  document.body.appendChild(script);
}