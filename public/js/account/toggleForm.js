function toggleForm(formId) {
  const allForms = document.querySelectorAll('.account-edit-form');
  allForms.forEach((f) => {
    if (f.id !== formId) f.style.display = 'none';
  });

  const form = document.getElementById(formId);
  form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

window.toggleForm = toggleForm;