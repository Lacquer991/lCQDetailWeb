function initBookingsAdmin() {
  document.querySelectorAll('.edit-booking-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.bookings-admin__card');
      const form = card.querySelector('.booking-edit-form-container');
      const isVisible = form.style.display !== 'none';

      document.querySelectorAll('.booking-edit-form-container').forEach((f) => {
        f.style.display = 'none';
      });

      if (!isVisible) {
        form.style.display = 'block';
        form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}

initBookingsAdmin();