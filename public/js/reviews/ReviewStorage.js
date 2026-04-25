export async function loadReviews() {
  const response = await fetch('/reviews/api');
  return response.json();
}

export async function saveReview(review) {
  const response = await fetch('/reviews/api', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(review),
  });
  return response.json();
}

export async function updateReview(id, review) {
  const response = await fetch(`/reviews/api/${id}/update`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(review),
  });
  return response.json();
}

export async function deleteReview(id) {
  const response = await fetch(`/reviews/api/${id}/delete`, {
    method: 'POST',
  });
  return response.json();
}