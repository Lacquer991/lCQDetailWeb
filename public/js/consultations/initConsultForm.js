function initConsultationForm() {
  const openBtn = document.getElementById('open-consultation-btn');
  const closeBtn = document.getElementById('close-consultation-btn');
  const container = document.getElementById('consultation-form-container');

  if (!openBtn || !closeBtn || !container) return;

  openBtn.addEventListener('click', () => {
    container.style.display = 'block';
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  closeBtn.addEventListener('click', () => {
    container.style.display = 'none';
  });

  container.addEventListener('click', (e) => {
    if (e.target === container) container.style.display = 'none';
  });
}

initConsultationForm();