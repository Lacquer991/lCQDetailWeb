export function initPageLoad() {
    window.addEventListener('load', function () {
        const loadTime = Math.round(performance.now());
        const info = document.getElementById('loadTime');
        if (info) info.textContent = `Время загрузки страницы: ${loadTime} мс`;

        const navLinks = document.querySelectorAll('.nav__link');
      const currentPath = window.location.pathname.replace(/\/$/, '');

      navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname.replace(/\/$/, '');

            if (linkPath === currentPath) {
                link.classList.add('nav__link--active');
            }
        });
    });
  window.addEventListener('load', () => {
    const clientTime = performance.now().toFixed(0);
    const el = document.querySelector('.server-time');
    if (el) {
      el.textContent += ` | Клиент: ${clientTime}ms`;
    }
  });
}


initPageLoad();