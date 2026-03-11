(function initReviewsSSE() {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const es = new EventSource('/services/events');

  es.addEventListener('service.created', (e) => {
    const data = JSON.parse(e.data);
    showToast(`Добавлена новая услуга: ${data.title}`, 'success');
  });

  es.addEventListener('service.updated', (e) => {
    const data = JSON.parse(e.data);
    showToast(`Одна из услуг обновлёна: ${data.title}`, 'info');
  });

  es.addEventListener('service.deleted', (e) => {
    const data = JSON.parse(e.data);
    showToast(`Одна услуга больше не актуальна`, 'danger');
  });

  es.onerror = () => {

  };

  function showToast(text, variant) {
    const el = document.createElement('div');
    el.className = `toast toast--${variant}`;
    el.textContent = text;
    container.appendChild(el);

    setTimeout(() => el.classList.add('toast--hide'), 3500);
    setTimeout(() => el.remove(), 4200);
  }
})();