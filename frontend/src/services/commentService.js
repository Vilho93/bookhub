const API_URL = `${import.meta.env.VITE_API_URL}/comments`;

const getCommentsByReview = async (reviewId) => {
  const response = await fetch(`${API_URL}/review/${reviewId}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Kommenttien haku epäonnistui"
    );
  }

  return data;
};

const createComment = async (reviewId, commentText) => {
  const token = localStorage.getItem("bookhubToken");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      reviewId,
      commentText,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Kommentin lisäys epäonnistui"
    );
  }

  return data;
};

// PR-07: hakee kirjautuneen käyttäjän omat kommentit
const getMyComments = async () => {
  const token = localStorage.getItem("bookhubToken");

  const response = await fetch(`${API_URL}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Kommenttien haku epäonnistui"
    );
  }

  return data;
};

export default {
  getCommentsByReview,
  createComment,
  getMyComments,
};