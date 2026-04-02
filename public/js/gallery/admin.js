document.addEventListener('DOMContentLoaded', function () {
  var addForm = document.getElementById('add-form-container');
  var addBtn = document.getElementById('open-add-btn');

  if (addBtn) {
    addBtn.addEventListener('click', function () {
      addForm.style.display = 'block';
      addBtn.style.display = 'none';
    });
  }

  document.querySelectorAll('[data-toggle-edit]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-toggle-edit');

      if (targetId === 'add') {
        addForm.style.display = 'none';
        addBtn.style.display = '';
        return;
      }
      var form = document.getElementById('edit-form-' + targetId);
      if (form) {
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
      }
    });
  });
});