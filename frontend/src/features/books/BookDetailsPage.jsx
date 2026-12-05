// Hakee yhden kirjan backendistä ja näyttää sen tiedot

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import bookService from "../../services/bookService";
import reviewService from "../../services/reviewService";
import readingService from "../../services/readingService";
import "./BookDetailsPage.css";
import MainLayout from "../../components/layout/MainLayout";
import ReviewForm from "../reviews/ReviewForm"; //arvostelulomakkeen tuonti
import CommentSection from "../comments/CommentSection";

function BookDetailsPage() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Tallennetaan kirjan arvostelut
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const displayedReviews = showAllReviews
  ? reviews
  : reviews.slice(0, 5);

  // Lasketaan tähtiarvioiden keskiarvo
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : null;
  // Pyöristetään keskiarvo lähimpään kokonaislukuun
  const roundedRating = averageRating ? Math.round(averageRating) : 0;

  // Luodaan tähtijono
  const stars = "★".repeat(roundedRating) + "☆".repeat(5 - roundedRating);

  const [status, setStatus] = useState("want_to_read");

  const [startDate, setStartDate] = useState("");

  const [endDate, setEndDate] = useState("");

  const [readingDays, setReadingDays] = useState(null);

  const [saveMessage, setSaveMessage] = useState("");

  const [readingExists, setReadingExists] = useState(false);

  const [isEditing, setIsEditing] = useState(false);

  const isLoggedIn = !!localStorage.getItem("bookhubToken");

  const statusLabels = {
    want_to_read: "Haluan lukea",
    reading: "Luen parhaillaan",
    finished: "Luettu",
    abandoned: "Keskeytetty",
  };

  const handleSaveReading = async () => {
    try {
      if (readingExists) {
        await readingService.updateReadingStatus(id, {
          status,
          start_date: startDate || null,
          end_date: endDate || null,
        });

        setSaveMessage("Lukutila päivitetty.");
        setTimeout(() => {
          setSaveMessage("");
        }, 3000);
        setIsEditing(false);
      } else {
        await readingService.createReadingStatus({
          book_id: id,
          status,
          start_date: startDate || null,
          end_date: endDate || null,
        });

        setReadingExists(true);

        setSaveMessage("Lukutila tallennettu.");
        setTimeout(() => {
          setSaveMessage("");
        }, 3000);
        setIsEditing(false);
      }
    } catch (error) {
      setSaveMessage(error.message);
    }
  };
  // Haetaan kirja kun sivu avataan tai id vaihtuu
  useEffect(() => {
    async function fetchBook() {
      try {
        const data = await bookService.getBookById(id);
        setBook(data);

        // Haetaan kirjan arvostelut
        const reviewData = await reviewService.getReviewsByBook(id);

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

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    async function fetchReadingStatus() {
      try {
        const data = await readingService.getReadingStatusByBookId(id);

        if (data) {
          setReadingExists(true);

          setStatus(data.status);

          setStartDate(data.start_date ? data.start_date.slice(0, 10) : "");

          setEndDate(data.end_date ? data.end_date.slice(0, 10) : "");

          setReadingDays(data.reading_days);
        }
      } catch (error) {
        console.error(error);
      }
    }

    fetchReadingStatus();
  }, [id, isLoggedIn]);

  if (loading) {
    return (
      <MainLayout>
        <p className="book-details-page">Ladataan kirjaa…</p>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <div className="book-details-page">
          <p className="book-details-error">{error}</p>
          <Link to="/books">← Takaisin kirjalistaan</Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="book-details-page">
        <Link to="/books">← Takaisin kirjalistaan</Link>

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

            <p className="book-details-author">{book.author}</p>

            {book.publication_year && (
              <p>Julkaisuvuosi: {book.publication_year}</p>
            )}

            {book.language && <p>Kieli: {book.language}</p>}

            {book.genre && <p>Genre: {book.genre}</p>}

            {book.isbn && <p>ISBN: {book.isbn}</p>}

            {book.description && (
              <p className="book-details-description">{book.description}</p>
            )}
            {!isLoggedIn && (
              <div className="reading-card">
                <h2>📖 Lukemisen seuranta</h2>

                <p>
                  Kirjaudu sisään tallentaaksesi lukutilan ja seurataksesi
                  lukuhistoriaasi.
                </p>
              </div>
            )}

            {isLoggedIn && (
              <>
                <hr />
                {!isEditing && (
                  <div className="reading-card">
                    <h2>Lukemisen seuranta</h2>

                    {!readingExists && (
                      <>
                        <p>Kirjaa ei ole vielä lisätty lukutiloihin.</p>

                        <button onClick={() => setIsEditing(true)}>
                          Lisää lukutilaan
                        </button>
                      </>
                    )}

                    {readingExists && (
                      <>
                        <span
                          className={`reading-status-badge status-${status}`}
                        >
                          {statusLabels[status]}
                        </span>

                        <div className="reading-summary">
                          <p>
                            <strong>Aloitettu:</strong>{" "}
                            {startDate
                              ? new Date(startDate).toLocaleDateString("fi-FI")
                              : "-"}
                          </p>

                          <p>
                            <strong>Lopetettu:</strong>{" "}
                            {endDate
                              ? new Date(endDate).toLocaleDateString("fi-FI")
                              : "-"}
                          </p>

                          <p>
                            <strong>Lukuaika:</strong> {readingDays ?? "-"}{" "}
                            päivää
                          </p>
                        </div>

                        <button onClick={() => setIsEditing(!isEditing)}>
                          Muokkaa lukutilaa
                        </button>
                      </>
                    )}
                  </div>
                )}

                {isEditing && (
                  <div className="reading-edit">
                    <label>Lukutila</label>

                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="want_to_read">Haluan lukea</option>

                      <option value="reading">Luen parhaillaan</option>

                      <option value="finished">Luettu</option>

                      <option value="abandoned">Keskeytetty</option>
                    </select>

                    <br />
                    <br />

                    <label>Aloituspäivä</label>

                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />

                    <br />
                    <br />

                    <label>Lopetuspäivä</label>

                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />

                    <br />
                    <br />

                    <button onClick={handleSaveReading}>
                      Tallenna muutokset
                    </button>

                    <button type="button" onClick={() => setIsEditing(false)}>
                      Peruuta
                    </button>
                  </div>
                )}

                {saveMessage && <p>{saveMessage}</p>}
              </>
            )}
          </section>

          {/* Oikea puoli: arviot ja arvostelut  */}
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
              <h2>Arvostele kirja</h2>

              {!showReviewForm && (
                <button
                  className="primary-button"
                  onClick={() => setShowReviewForm(true)}
                >
                  Lisää arvostelu
                </button>
              )}

              {showReviewForm && (
                <>
                  <ReviewForm bookId={book.id} />

                  <button
                   className="primary-button review-form-cancel"
                   type="button"
                   onClick={() => setShowReviewForm(false)}
                  >
                   Peruuta
                  </button>
               </>
              )}
            </section>

            <section className="book-details-box">
              <h2>Arvostelut ({reviews.length})</h2>

             {reviews.length === 0 ? (
               <p>Ei vielä arvosteluja.</p>
             ) : (
                <>
                 {displayedReviews.map((review) => (
                   <div
                     key={review.id}
                     className="review-card"
                    >
                     <p>
                       {"★".repeat(review.rating)}
                       {"☆".repeat(5 - review.rating)}
                      </p>

                     {review.review_text && (
                        <p>{review.review_text}</p>
                      )}

                     <small>
                       {new Date(review.created_at)
                         .toLocaleDateString("fi-FI")}
                     </small>

                     <CommentSection
                      reviewId={review.id}
                     />

                     <hr />
                    </div>
                  ))}

                  {reviews.length > 5 && (
                   <button
                      type="button"
                      onClick={() =>
                       setShowAllReviews(!showAllReviews)
                      }
                    >
                     {showAllReviews
                        ? "Näytä vähemmän"
                       : "Näytä kaikki arvostelut"}
                    </button>
                  )}
               </>
              )}
            </section>
          </aside>
        </div>
      </div>
    </MainLayout>
  );
}

export default BookDetailsPage;
