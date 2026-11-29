// Arvosteluihin liittyvän API:n osoite
const API_URL = "http://localhost:3000/api/reviews";

/**
 * Luo uuden arvostelun
 * @param {Object} reviewData
 * @returns {Promise<Object>}
 */
const createReview = async (reviewData) => {

  // Haetaan käyttäjän token localStoragesta
  const token = localStorage.getItem("bookhubToken");

  // Lähetetään POST-pyyntö backendille
  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",

      // Lähetetään token mukana
      Authorization: `Bearer ${token}`
    },

    // Muutetaan JS-objekti JSON-muotoon
    body: JSON.stringify(reviewData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Arvostelun luonti epäonnistui"
    );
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
  getReviewsByBook
};