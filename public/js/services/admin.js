function initServicesAdmin() {
  const addBtn = document.getElementById('open-add-service-btn');
  const addFormContainer = document.getElementById('service-add-form-container');
  const cancelAddBtn = document.getElementById('cancel-add-btn');

  if (addBtn && addFormContainer) {
    addBtn.addEventListener('click', () => {
      const isVisible = addFormContainer.style.display !== 'none';
      addFormContainer.style.display = isVisible ? 'none' : 'block';

      if (!isVisible) {
        hideAllEditForms();
      }
    });
  }

  if (cancelAddBtn && addFormContainer) {
    cancelAddBtn.addEventListener('click', () => {
      addFormContainer.style.display = 'none';
    });
  }

  document.querySelectorAll('.edit-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.services-admin__card');
      const editForm = card.querySelector('.service-edit-form-container');
      const isVisible = editForm.style.display !== 'none';

      hideAllEditForms();

      if (addFormContainer) {
        addFormContainer.style.display = 'none';
      }

      if (!isVisible) {
        editForm.style.display = 'block';
        editForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  document.querySelectorAll('.cancel-edit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const editForm = btn.closest('.service-edit-form-container');
      editForm.style.display = 'none';
    });
  });
}

function hideAllEditForms() {
  document.querySelectorAll('.service-edit-form-container').forEach((form) => {
    form.style.display = 'none';
  });
}

initServicesAdmin();