// Arvosteluihin liittyvät API-kutsut
const API_URL = `${import.meta.env.VITE_API_URL}/reviews`;

// Luo uuden arvostelun (AR-06)
const createReview = async (reviewData) => {
  const token = localStorage.getItem("bookhubToken");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(reviewData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Arvostelun luonti epäonnistui");
  }

  return data;
};

// Hakee kirjautuneen käyttäjän omat arvostelut (PR-06)
const getMyReviews = async () => {
  const token = localStorage.getItem("bookhubToken");

  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Arvostelujen hakeminen epäonnistui");
  }

  return data;
};


/**
 * Hakee tietyn kirjan kaikki arvostelut
 * @param {string} bookId
 * @returns {Promise<Array>}
 */
const getReviewsByBook = async (bookId) => {

  const response = await fetch(
    `${API_URL}/book/${bookId}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Arvostelujen haku epäonnistui"
    );
  }

  return data;
};

export default {
  createReview,
  getReviewsByBook,
  getMyReviews

};