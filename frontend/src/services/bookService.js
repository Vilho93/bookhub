const API_URL = `${import.meta.env.VITE_API_URL}/books`;

const createBook = async (bookData) => {

  const token =
    localStorage.getItem(
      "bookhubToken"
    );

  const response =
    await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",

        Authorization:
          `Bearer ${token}`
      },

      body: JSON.stringify(bookData)
    });

  const data =
    await response.json();

  if (!response.ok) {

    throw new Error(
      data.message ||
      "Kirjan lisäys epäonnistui"
    );

  }

  return data;
};

// Kaikkien kirjojen haku (KI-07) julkinen haku ei tarvitse token
const getBooks = async () => {
  const response = await fetch(API_URL);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Kirjojen haku epäonnistui");
  }

  return data;
};
// Yhden kirjan haku id perusteella julkinen ei tarvitse token
const getBookById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Kirjan haku epäonnistui");
  }

  return data;
};

export default {
  createBook,
  getBooks,
  getBookById
};