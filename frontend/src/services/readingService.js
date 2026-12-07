const API_URL = `${import.meta.env.VITE_API_URL}/reading`;

const getToken = () =>
  localStorage.getItem(
    "bookhubToken"
  );

const getHeaders = () => ({
  "Content-Type":
    "application/json",

  Authorization:
    `Bearer ${getToken()}`
});

const getReadingStatuses =
  async () => {

    const response =
      await fetch(API_URL, {
        headers:
          getHeaders()
      });

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
        "Lukutilojen haku epäonnistui"
      );
    }

    return data;
};

const createReadingStatus =
  async (readingData) => {

    const response =
      await fetch(API_URL, {
        method: "POST",

        headers:
          getHeaders(),

        body: JSON.stringify(
          readingData
        )
      });

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
        "Tallennus epäonnistui"
      );
    }

    return data;
};

const updateReadingStatus =
  async (
    bookId,
    readingData
  ) => {

    const response =
      await fetch(
        `${API_URL}/${bookId}`,
        {
          method: "PUT",

          headers:
            getHeaders(),

          body: JSON.stringify(
            readingData
          )
        }
      );

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
        "Päivitys epäonnistui"
      );
    }

    return data;
};

const getReadingStatusByBookId =
  async (bookId) => {

    const response =
      await fetch(
        `${API_URL}/${bookId}`,
        {
          headers:
            getHeaders()
        }
      );

    if (
      response.status === 404
    ) {
      return null;
    }

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
        "Lukutilan haku epäonnistui"
      );
    }

    return data;
};

export default {
  getReadingStatuses,
  getReadingStatusByBookId,
  createReadingStatus,
  updateReadingStatus,
};