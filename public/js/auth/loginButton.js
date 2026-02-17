export function initLoginButton() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  if (!isLoggedIn) return;

  const loginBtnContainer = document.querySelector('.header__login-link');
  if (loginBtnContainer) {
    loginBtnContainer.outerHTML = `
            <div class="header__user-info">
                <a href="/account" class="btn btn--secondary">Личный кабинет</a>
                <button class="btn btn--primary" id="logout-btn">Выйти</button>
            </div>
        `;
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('isLoggedIn');
      window.location.href = '/';
    });
  }

  document.querySelectorAll('a[href="/"]').forEach(link => {
    link.setAttribute('href', '/?auth=true');
  });
}

function ensureAuthParam() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const url = new URL(window.location.href);

  if (url.pathname !== '/') return;

  if (isLoggedIn && url.searchParams.get('auth') !== 'true') {
    url.searchParams.set('auth', 'true');
    window.location.replace(url.toString());
    return;
  }

  if (!isLoggedIn && url.searchParams.get('auth') === 'true') {
    url.searchParams.delete('auth');
    window.location.replace(url.toString());
  }
}

ensureAuthParam();
initLoginButton();