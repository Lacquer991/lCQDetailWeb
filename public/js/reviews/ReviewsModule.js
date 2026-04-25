import { loadReviews } from './ReviewStorage.js';
import { initForms } from './ReviewForms.js';
import { loadExternalReviews } from './ReviewExternal.js';
import { renderAllReviews } from './ReviewRenderer.js';

export async function initReviews() {
  const config = window.__reviewsConfig || {};
  const dbReviews = await loadReviews();
  const reviews = dbReviews.map((r) => ({
    ...r,
    source: 'db',
  }));

  const externalReviews = JSON.parse(localStorage.getItem('externalReviews') || '[]');
  const allReviews = [...reviews, ...externalReviews];

  const reviewsContainer = document.querySelector('.reviews');
  const template = document.getElementById('review-template');
  const formContainer = document.getElementById('review-form-container');
  const form = document.getElementById('review-form');
  const editFormContainer = document.getElementById('review-edit-form-container');
  const editForm = document.getElementById('review-edit-form');
  const openFormBtn = document.getElementById('open-form-btn');
  const deleteBtn = document.getElementById('delete-review-btn');
  const getBtn = document.getElementById('external-reviews-btn');
  const loader = document.getElementById('loader');

  renderAllReviews(allReviews, template, reviewsContainer, editFormContainer, openFormBtn, editForm);

  if (config.isAuthenticated) {
    initForms(allReviews, template, reviewsContainer, formContainer, form, editFormContainer, editForm, openFormBtn, deleteBtn);
  }

  getBtn.addEventListener('click', () =>
    loadExternalReviews(allReviews, template, reviewsContainer, editFormContainer, openFormBtn, editForm, loader, getBtn),
  );
}
initReviews();