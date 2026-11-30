// Profiilisivu käyttäjän tiedot omat kirjat ja tilastot
// Omat kirjat ja tilastojen arvot lisätään myöhemmin

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import reviewService from "../../services/reviewService";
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
      .then((reviews) => setReviewCount(reviews.length))
      .catch(() => setReviewCount(null));
  }, [navigate]);

    // Tilastojen arvot puuttuvat näytetään viivana
  const statValues = {
    "Arvostelujen määrä": reviewCount,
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
            <p>Ei vielä luettuja kirjoja.</p>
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