import { useState } from "react";

import bookService
  from "../../services/bookService";

import "./AddBookPage.css";

function AddBookPage() {

  const [title, setTitle] =
    useState("");

  const [author, setAuthor] =
    useState("");

  const [publicationYear,
    setPublicationYear] =
    useState("");

  const [isbn, setIsbn] =
    useState("");

  const [message, setMessage] =
    useState("");

  async function handleSubmit(
    event
  ) {

    event.preventDefault();

    if (!title || !author) {

      setMessage(
        "Täytä kirjan nimi ja kirjailija."
      );

      return;
    }

    try {

      const result =
        await bookService.createBook({
          title,
          author,
          publication_year:
            publicationYear || null,
          isbn
        });

      setMessage(
        result.message
      );

      setTitle("");
      setAuthor("");
      setPublicationYear("");
      setIsbn("");

    } catch (error) {

      setMessage(
        error.message
      );

    }
  }

  return (
    <div className="add-book-page">

      <div className="add-book-box">

        <h1 className="add-book-title">
          LISÄÄ KIRJA
        </h1>

        <form onSubmit={handleSubmit}>

          <label>
            Kirjan nimi *
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <label>
            Kirjailija *
          </label>

          <input
            type="text"
            value={author}
            onChange={(e) =>
              setAuthor(e.target.value)
            }
          />

          <label>
            Julkaisuvuosi
          </label>

          <input
            type="number"
            value={publicationYear}
            onChange={(e) =>
              setPublicationYear(
                e.target.value
              )
            }
          />

          <label>
            ISBN
          </label>

          <input
            type="text"
            value={isbn}
            onChange={(e) =>
              setIsbn(e.target.value)
            }
          />

          <button type="submit">
            LISÄÄ KIRJA
          </button>

        </form>

        {message && (
          <p className="add-book-message">
            {message}
          </p>
        )}

      </div>

    </div>
  );
}

export default AddBookPage;