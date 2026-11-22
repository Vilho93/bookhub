const API_URL =
  "http://localhost:3000/api/books";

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

export default {
  createBook
};