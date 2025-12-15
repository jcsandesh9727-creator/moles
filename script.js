document.addEventListener('DOMContentLoaded', () => {
  const moles = Array.from(document.querySelectorAll('.mole'));
  const scoreEl = document.getElementById('score');
  const messageEl = document.getElementById('message');
  const restartBtn = document.getElementById('restart');

  let score = 0;
  let activeIndex = -1;
  let intervalId = null;
  let gameOver = false;

  function pickRandomIndex() {
    if (moles.length === 0) return -1;
    let next;
    do {
      next = Math.floor(Math.random() * moles.length);
    } while (next === activeIndex && moles.length > 1);
    return next;
  }

  function clearActive() {
    if (activeIndex >= 0) moles[activeIndex].classList.remove('active');
    activeIndex = -1;
  }

  function showRandomMole() {
    if (gameOver) return;
    clearActive();
    const idx = pickRandomIndex();
    if (idx >= 0) {
      activeIndex = idx;
      moles[activeIndex].classList.add('active');
    }
  }

  function startGame() {
    clearInterval(intervalId);
    gameOver = false;
    score = 0;
    scoreEl.textContent = String(score);
    messageEl.textContent = '';
    showRandomMole();
    intervalId = setInterval(showRandomMole, 1000);
  }

  function endGame() {
    clearInterval(intervalId);
    gameOver = true;
    clearActive();
    messageEl.textContent = '🎉 You win!';
  }

  moles.forEach((mole) => {
    mole.addEventListener('click', (e) => {
      if (gameOver) return;
      const isActive = mole.classList.contains('active');
      if (!isActive) return;
      score += 1;
      scoreEl.textContent = String(score);
      mole.classList.remove('active');
      activeIndex = -1;
      if (score >= 5) endGame();
    });
  });

  restartBtn.addEventListener('click', startGame);

  // Start automatically
  startGame();
});
