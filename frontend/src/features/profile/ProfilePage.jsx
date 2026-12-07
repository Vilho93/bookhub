// Profiilisivu käyttäjän tiedot omat kirjat ja tilastot


import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import reviewService from "../../services/reviewService";
import readingStatusService from "../../services/readingService"; // tuodaan luetut kirjat
import commentService from "../../services/commentService";
import "./ProfilePage.css";

// Profiilin tilastot
const STATS = [
  "Luettujen kirjojen määrä",
  "Keskimääräinen tähtiarvio",
  "Luetut genret",
  "Luetut kielet",
  "Arvostelujen määrä",
  "Kommenttien määrä",
  "Keskimääräinen lukuaika",
];

function ProfilePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [reviewCount, setReviewCount] = useState(null); // PR-06
  const [readBookCount, setReadBookCount] = useState(null); //PR-02
  const [averageRating, setAverageRating] = useState(null); // PR-03
  const [averageReadingDays, setAverageReadingDays] = useState(null); // PR-08
  const [readGenres, setReadGenres] = useState(null); // PR-04
  const [readLanguages, setReadLanguages] = useState(null); // PR-05
  const [commentCount, setCommentCount] = useState(null); // PR-07
  const [myBooks, setMyBooks] = useState([]); // PR-09

  const readingStatusLabels = {
  want_to_read: "Haluan lukea",
  reading: "Kesken",
  finished: "Luettu",
  abandoned: "Keskeytetty",
};

  // Haetaan kirjautunut käyttäjä localStoragesta kun sivu avataan
  useEffect(() => {
    const token = localStorage.getItem("bookhubToken");
    const savedUser = localStorage.getItem("bookhubUser");

    // Jos käyttäjä ei ole kirjautunut ohjataan kirjautumissivulle
    if (!token || !savedUser) {
      navigate("/login");
      return;
    }

    // bookhubUser sisältää kirjautumisessa tallennetun käyttäjänimen
    setUser({ username: savedUser });

    // PR-06: haetaan käyttäjän arvostelut ja lasketaan niiden määrä
    reviewService
      .getMyReviews()
      .then((reviews) => {
        setReviewCount(reviews.length);

        // PR-03: tähtiarvioiden keskiarvo yhden desimaalin tarkkuudella
        if (reviews.length > 0) {
          const total = reviews.reduce((sum, review) => sum + review.rating, 0);
          setAverageRating((total / reviews.length).toFixed(1));
        }
      })
      .catch(() => setReviewCount(null));

    // PR-07: haetaan käyttäjän omat kommentit ja lasketaan niiden määrä
    commentService
      .getMyComments()
      .then((comments) => setCommentCount(comments.length))
      .catch(() => setCommentCount(null));

    // PR-02: haetaan luetut kirjat ja lasketaan niiden määrä
    readingStatusService
      .getReadingStatuses()
      .then((statuses) => {
        setMyBooks(statuses)

        const finishedBooks = statuses.filter(
          (book) => book.status === "finished",
        );

        setReadBookCount(finishedBooks.length);

        // PR-08: luettujen kirjojen keskimääräinen lukuaika päivinä
        const booksWithDays = finishedBooks.filter(
          (book) => book.reading_days !== null,
        );

        if (booksWithDays.length > 0) {
          const totalDays = booksWithDays.reduce(
            (sum, book) => sum + Number(book.reading_days),
            0,
          );
          setAverageReadingDays(Math.round(totalDays / booksWithDays.length));
        }

        // PR-04: luettujen kirjojen genrejakauma esim. "Fantasia (2), Romaani (1)"
        const genreCounts = {};
        finishedBooks.forEach((book) => {
          if (book.genre) {
            genreCounts[book.genre] = (genreCounts[book.genre] || 0) + 1;
          }
        });
        const genreText = Object.entries(genreCounts)
          .map(([genre, count]) => `${genre} (${count})`)
          .join(", ");
        setReadGenres(genreText || null);

        // PR-05, luettujen kielien kielijakauma
        const languageCounts = {};

        finishedBooks.forEach((book) => {
          if (book.language) {
            languageCounts[book.language] =
              (languageCounts[book.language] || 0) + 1;
          }
        });

        const languageText = Object.entries(languageCounts)
          .map(([language, count]) => `${language} (${count})`)
          .join(", ");

        setReadLanguages(languageText || null);
      })
      .catch(() => setReadBookCount(null));
  }, [navigate]);

  // Tilastojen arvot puuttuvat näytetään viivana
  const statValues = {
    "Luettujen kirjojen määrä": readBookCount, //luettujen kirjojen määrä
    "Keskimääräinen tähtiarvio": averageRating ? `${averageRating} / 5` : null, // PR-03
    "Luetut genret": readGenres, // PR-04
    "Luetut kielet": readLanguages, // PR-05
    "Arvostelujen määrä": reviewCount,
    "Kommenttien määrä": commentCount, // PR-07
    "Keskimääräinen lukuaika":
      averageReadingDays !== null ? `${averageReadingDays} päivää` : null, // PR-08
  };
  // Ei näytetä mitään ennen kuin käyttäjä on haettu
  if (!user) {
    return null;
  }

  return (
    <MainLayout>
      <div className="profile-page">
        {/* Käyttäjän tiedot */}
        <section className="profile-header">
          <h1>{user.username}</h1>
          <p>Tervetuloa profiiliisi!</p>
        </section>

        <div className="profile-layout">
          {/* Vasen puoli: omat kirjat */}
          <section className="profile-box">
            <h2>Omat kirjat</h2>
            {myBooks.length === 0 ? (
              <p>Ei vielä kirjoja.</p>
            ) : (
              myBooks.map((book) => (
                <Link
                  key={book.book_id}
                  to={`/books/${book.book_id}`}
                  className="profile-book-link"
                >
                  <strong>{book.title}</strong>

                  <br />

                  {book.author}

                  <br />

                  <span className="profile-book-status">
  {readingStatusLabels[book.status]}
</span>
                </Link>
              ))
            )}
          </section>

          {/* Oikea puoli: tilastot*/}
          <section className="profile-box">
            <h2>Tilastot</h2>
            <ul className="profile-stats">
              {STATS.map((stat) => (
                <li key={stat} className="profile-stat">
                  <span>{stat}</span>
                  <strong>{statValues[stat] ?? "–"}</strong>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}

export default ProfilePage;
