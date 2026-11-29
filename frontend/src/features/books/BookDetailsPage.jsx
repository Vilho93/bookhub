// Hakee yhden kirjan backendistä ja näyttää sen tiedot

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import bookService from "../../services/bookService";
import reviewService from "../../services/reviewService";
import "./BookDetailsPage.css";
import MainLayout from "../../components/layout/MainLayout";
import ReviewForm from "../reviews/ReviewForm"; //arvostelulomakkeen tuonti

function BookDetailsPage() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Tallennetaan kirjan arvostelut
  const [reviews, setReviews] = useState([]);
  // Lasketaan tähtiarvioiden keskiarvo
const averageRating =
  reviews.length > 0
    ? (
        reviews.reduce(
          (sum, review) => sum + review.rating,
          0
        ) / reviews.length
      ).toFixed(1)
    : null;
    // Pyöristetään keskiarvo lähimpään kokonaislukuun
const roundedRating = averageRating
  ? Math.round(averageRating)
  : 0;

// Luodaan tähtijono
const stars =
  "★".repeat(roundedRating) +
  "☆".repeat(5 - roundedRating);

  // Haetaan kirja kun sivu avataan tai id vaihtuu
  useEffect(() => {
    async function fetchBook() {
      try {
        const data = await bookService.getBookById(id);
        setBook(data);

        // Haetaan kirjan arvostelut
        const reviewData =
        await reviewService.getReviewsByBook(id);

        console.log("Arvostelut:", reviewData);

        setReviews(reviewData);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <p className="book-details-page">
          Ladataan kirjaa…
        </p>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <div className="book-details-page">
          <p className="book-details-error">{error}</p>
          <Link to="/books">
            ← Takaisin kirjalistaan
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="book-details-page">
        <Link to="/books">
          ← Takaisin kirjalistaan
        </Link>

        <div className="book-details-layout">

          {/* Vasen puoli: kirjan tiedot */}
          <section className="book-details-box">

            {book.cover_image && (
              <img
                src={book.cover_image}
                alt={book.title}
                className="book-details-cover"
              />
            )}

            <h1>{book.title}</h1>

            <p className="book-details-author">
              {book.author}
            </p>

            {book.publication_year && (
              <p>
                Julkaisuvuosi: {book.publication_year}
              </p>
            )}

            {book.isbn && (
              <p>
                ISBN: {book.isbn}
              </p>
            )}

            {book.description && (
              <p className="book-details-description">
                {book.description}
              </p>
            )}
          </section>

          {/* Oikea puoli: arviot ja arvostelut */}
          <aside className="book-details-side">

            <section className="book-details-box">
              <h2>Tähtiarvioiden keskiarvo</h2>

              <p>{stars}</p>
              {averageRating ? (
                <>
                <p>Keskiarvo: {averageRating} / 5</p>
                <p>Arvosteluja yhteensä: {reviews.length}</p>
              </>
              ) : (
              <p>Ei vielä arvioita.</p>
              )}
              
            </section>

          <section className="book-details-box">
            <ReviewForm bookId={book.id} />
          </section>

            <section className="book-details-box">
              <h2>Viimeisimmät arvostelut</h2>
              <p>Ei vielä arvosteluja.</p>
            </section>

          </aside>
        </div>
      </div>
    </MainLayout>
  );
}

export default BookDetailsPage;