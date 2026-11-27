// Hakutoiminnot (KI-09 ja KI-10) lisätään tälle sivulle myöhemmin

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

  return (
    <MainLayout>
    <div className="book-list-page">
      <h1>Kirjat</h1>

      {/* Näytetään eri sisältö tilanteen mukaan */}
      {loading && <p>Ladataan kirjoja…</p>}

      {error && <p className="book-list-error">{error}</p>}

      {!loading && !error && books.length === 0 && (
        <p>Kirjoja ei vielä ole. <Link to="/add-book">Lisää ensimmäinen kirja</Link></p>
      )}

      {/* Kirjalista jokainen kirja on kortti joka vie kirjan omalle sivulle */}
      <ul className="book-list">
        {books.map((book) => (
          <li key={book.id} className="book-card">
            <Link to={`/books/${book.id}`}>
              <h2>{book.title}</h2>
              <p>{book.author}</p>
              {book.publication_year && (
                <p className="book-year">{book.publication_year}</p>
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