document.addEventListener('DOMContentLoaded', () => {
  const colorSwitcher = document.getElementById('color-switcher');
  const counters = document.querySelectorAll('.counter');

  colorSwitcher.addEventListener('click', () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = randomColor;
  });

  counters.forEach(counter => {
    const count = counter.getAttribute('data-count');
    let currentCount = 0;

    const interval = setInterval(() => {
      if (currentCount < count) {
        currentCount++;
        counter.textContent = currentCount;
      } else {
        clearInterval(interval);
      }
    }, 10);
  });
});