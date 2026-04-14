import { saveReview, updateReview, deleteReview } from './ReviewStorage.js';
import { validateReview } from './ReviewValidator.js';
import { renderAllReviews } from './ReviewRenderer.js';

export function initForms(reviews, template, reviewsContainer, formContainer, form, editFormContainer, editForm, openFormBtn, deleteBtn) {
  const config = window.__reviewsConfig || {};

  if (openFormBtn && config.isAuthenticated) {
    openFormBtn.addEventListener('click', () => {
      const isShow = formContainer.classList.contains('show');
      if (isShow) {
        formContainer.classList.remove('show');
      } else {
        formContainer.classList.add('show');
        if (editFormContainer) editFormContainer.classList.remove('show');
      }
    });
  }
  if (form && config.isAuthenticated) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newReview = {
        author: form.author.value.trim(),
        serviceId: parseInt(form.serviceId.value),
        text: form.text.value.trim(),
        rating: parseInt(form.rating.value),
      };
      if (!validateReview(newReview)) return;

      try {
        const created = await saveReview(newReview);
        reviews.push({
          id: created.id,
          author: created.author,
          service: created.service?.title || 'Не указана',
          serviceId: created.serviceId,
          text: created.text,
          rating: created.rating,
          userId: created.userId,
          isOwner: true,
          source: 'db',
        });
        renderAllReviews(reviews, template, reviewsContainer, editFormContainer, openFormBtn, editForm);
        form.reset();
        formContainer.classList.remove('show');
      } catch (error) {
        console.error('Ошибка сохранения:', error);
        alert('Не удалось сохранить отзыв.');
      }
    });
  }
  if (editForm && config.isAuthenticated) {
    editForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const editId = editForm.dataset.editId;
      if (!editId) return;

      const updatedReview = {
        author: editForm.author.value.trim(),
        serviceId: parseInt(editForm.serviceId.value),
        text: editForm.text.value.trim(),
        rating: parseInt(editForm.rating.value),
      };
      if (!validateReview(updatedReview)) return;

      try {
        const updated = await updateReview(editId, updatedReview);
        const index = reviews.findIndex((r) => r.id === parseInt(editId));
        if (index !== -1) {
          reviews[index] = {
            id: updated.id,
            author: updated.author,
            service: updated.service?.title || 'Не указана',
            serviceId: updated.serviceId,
            text: updated.text,
            rating: updated.rating,
            userId: updated.userId,
            isOwner: true,
            source: 'db',
          };
        }
        renderAllReviews(reviews, template, reviewsContainer, editFormContainer, openFormBtn, editForm);
        editForm.reset();
        editFormContainer.classList.remove('show');
        openFormBtn.style.display = 'block';
        editForm.dataset.editId = '';
      } catch (error) {
        console.error('Ошибка обновления:', error);
        alert('Не удалось обновить отзыв.');
      }
    });
  }
  if (deleteBtn && config.isAuthenticated) {
    deleteBtn.addEventListener('click', async () => {
      const editId = editForm.dataset.editId;
      if (!editId) return;

      if (!confirm('Удалить отзыв?')) return;

      try {
        await deleteReview(editId);
        const index = reviews.findIndex((r) => r.id === parseInt(editId));
        if (index !== -1) reviews.splice(index, 1);
        renderAllReviews(reviews, template, reviewsContainer, editFormContainer, openFormBtn, editForm);
        editForm.reset();
        editFormContainer.classList.remove('show');
        openFormBtn.style.display = 'block';
        editForm.dataset.editId = '';
      } catch (error) {
        console.error('Ошибка удаления:', error);
        alert('Не удалось удалить отзыв.');
      }
    });
  }
}