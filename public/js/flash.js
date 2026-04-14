document.addEventListener('DOMContentLoaded', () => {
  const flashes = document.querySelectorAll('.flash-message');
  if (!flashes.length) return;

  setTimeout(() => {
    flashes.forEach((flash) => flash.classList.add('flash--hide'));
  }, 3000);

  setTimeout(() => {
    flashes.forEach((flash) => flash.remove());
  }, 3500);
});