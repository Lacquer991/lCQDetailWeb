(function initGlobalSSE() {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const serviceEvents = new EventSource('/services/events');

  serviceEvents.addEventListener('service.created', (e) => {
    const data = JSON.parse(e.data);
    showToast(`Добавлена новая услуга: ${data.title}`, 'success');
  });

  serviceEvents.addEventListener('service.updated', (e) => {
    const data = JSON.parse(e.data);
    showToast(`Услуга обновлена: ${data.title}`, 'info');
  });

  serviceEvents.addEventListener('service.deleted', (e) => {
    const data = JSON.parse(e.data);
    showToast(`Услуга удалена (id=${data.id})`, 'danger');
  });

  window.addEventListener('beforeunload', () => {
    serviceEvents.close();
  });

  function showToast(text, variant) {
    const el = document.createElement('div');
    el.className = `toast toast--${variant}`;
    el.textContent = text;
    container.appendChild(el);

    setTimeout(() => el.classList.add('toast--hide'), 3500);
    setTimeout(() => el.remove(), 4200);
  }
})();