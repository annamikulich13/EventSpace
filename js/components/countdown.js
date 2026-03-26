function createCountdown() {
  const targetDate = new Date(2026, 5, 15, 18, 0, 0);

  function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      const countdownDiv = document.getElementById('countdown');
      if (countdownDiv) {
        countdownDiv.innerHTML =
          '<div class="countdown-finished">🎉 Фестиваль начался! 🎉</div>';
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(
      2,
      '0'
    );
    document.getElementById('minutes').textContent = String(minutes).padStart(
      2,
      '0'
    );
    document.getElementById('seconds').textContent = String(seconds).padStart(
      2,
      '0'
    );
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
  console.log('Счетчик запущен');
}
