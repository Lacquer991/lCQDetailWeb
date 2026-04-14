import { renderTopServices } from './TopService.js';

export function renderReview(review, template, reviewsContainer, editFormContainer, openFormBtn, editForm) {
  const clone = template.content.cloneNode(true);
  const card = clone.querySelector('.reviews__card');
  card.dataset.id = review.id || '';
  card.dataset.source = review.source || 'db';
  card.dataset.userId = review.userId || '';

  card.querySelector('.reviews__author').textContent = review.author;
  card.querySelector('.reviews__service').textContent = review.service;
  card.querySelector('.reviews__text p').textContent = review.text;

  const filledStars = '★'.repeat(review.rating);
  const emptyStars = '☆'.repeat(5 - review.rating);
  card.querySelector('.reviews__rating').textContent = filledStars + emptyStars;

  const editBtn = card.querySelector('.reviews__edit-btn');
  const config = window.__reviewsConfig || {};
  const canEdit = review.source !== 'external' &&
    config.isAuthenticated &&
    review.isOwner;

  if (!canEdit) {
    editBtn.style.display = 'none';
  } else {
    editBtn.addEventListener('click', () => {
      const isShow = editFormContainer.classList.contains('show');

      if (isShow && editForm.dataset.editId === String(review.id)) {
        editFormContainer.classList.remove('show');
        openFormBtn.style.display = 'block';
        editForm.dataset.editId = '';
        return;
      }

      editFormContainer.classList.add('show');
      openFormBtn.style.display = 'none';

      editForm.author.value = review.author;
      if (editForm.serviceId) {
        editForm.serviceId.value = review.serviceId || '';
      }
      editForm.text.value = review.text;
      editForm.rating.value = review.rating;

      window.scrollTo({ top: 0, behavior: 'smooth' });
      editForm.dataset.editId = review.id;
    });
  }

  reviewsContainer.appendChild(clone);
}

export function renderAllReviews(reviews, template, reviewsContainer, editFormContainer, openFormBtn, editForm) {
  reviewsContainer.innerHTML = '';
  reviews.forEach((review) =>
    renderReview(review, template, reviewsContainer, editFormContainer, openFormBtn, editForm),
  );
  renderTopServices(reviews);
}