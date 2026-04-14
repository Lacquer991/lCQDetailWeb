function initLocationsAdmin() {
  const addBtn = document.getElementById('open-add-location-btn');
  const addFormContainer = document.getElementById('location-add-form-container');
  const cancelAddBtn = document.getElementById('cancel-add-btn');

  if (addBtn && addFormContainer) {
    addBtn.addEventListener('click', () => {
      const isVisible = addFormContainer.style.display !== 'none';
      addFormContainer.style.display = isVisible ? 'none' : 'block';
      if (!isVisible) hideAllEditForms();
    });
  }

  if (cancelAddBtn && addFormContainer) {
    cancelAddBtn.addEventListener('click', () => {
      addFormContainer.style.display = 'none';
    });
  }

  document.querySelectorAll('.edit-location-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.locations-admin__card');
      const form = card.querySelector('.location-edit-form-container');
      const isVisible = form.style.display !== 'none';

      hideAllEditForms();
      if (addFormContainer) addFormContainer.style.display = 'none';

      if (!isVisible) {
        form.style.display = 'block';
        form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  document.querySelectorAll('.cancel-edit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.location-edit-form-container').style.display = 'none';
    });
  });
}

function hideAllEditForms() {
  document.querySelectorAll('.location-edit-form-container').forEach((form) => {
    form.style.display = 'none';
  });
}

initLocationsAdmin();