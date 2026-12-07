// Kirjalista (KI-07) ja haku nimellä (KI-09) tai kirjailijalla (KI-10)

// useState muistaa tiedot ja useEffect suoritetaan kun sivu avataan
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import bookService from "../../services/bookService";
import "./BookListPage.css";
import MainLayout from "../../components/layout/MainLayout";

function BookListPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Haetaan kirjat kerran kun sivu avataan
  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await bookService.getBooks();
        setBooks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  // KI-09 ja KI-10: näytetään kirjat, joiden nimessä tai kirjailijassa on hakusana
  const search = searchTerm.toLowerCase();

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search) ||
      (book.author || "").toLowerCase().includes(search)
  );

  return (
    <MainLayout>
      <div className="book-list-page">
        <h1>Kirjat</h1>

        {/* Hakukenttä */}
        <input
          type="text"
          className="book-search"
          placeholder="Hae nimellä tai kirjailijalla..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {loading && <p>Ladataan kirjoja…</p>}

        {error && (
          <p className="book-list-error">
            {error}
          </p>
        )}

        {!loading && !error && books.length === 0 && (
          <p>
            Kirjoja ei vielä ole.{" "}
            <Link to="/add-book">
              Lisää ensimmäinen kirja
            </Link>
          </p>
        )}

        {!loading &&
          !error &&
          books.length > 0 &&
          filteredBooks.length === 0 && (
            <p>Hakusanalla ei löytynyt kirjoja.</p>
          )}

        {/* Kirjalista */}
        <ul className="book-list">
          {filteredBooks.map((book) => (
            <li
              key={book.id}
              className="book-card"
            >
              <Link to={`/books/${book.id}`}>
                {book.cover_image && (
                  <img
                    src={book.cover_image}
                    alt={book.title}
                    className="book-cover"
                  />
                )}

                <h2>{book.title}</h2>

                <p>{book.author}</p>

                {book.publication_year && (
                  <p className="book-year">
                    {book.publication_year}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </MainLayout>
  );
}

export default BookListPage;