// Arvosteluihin liittyvät API kutsut
const API_URL = "http://localhost:3000/api/reviews";

// Hakee kirjautuneen käyttäjän omat arvostelut (vaatii kirjautumisen)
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

export default {
  getMyReviews,
};