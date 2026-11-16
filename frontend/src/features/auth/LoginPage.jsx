// Ulkoasu käyttöliittymäluonnoksen mukaan.

// useState: muistaa, mitä käyttäjä kirjoittaa kenttiin
import { useState } from "react";
// Link: linkki toiselle sivulle ilman koko sivun uudelleenlatausta
import { Link } from "react-router-dom";
import "./LoginPage.css";

function LoginPage() {
  // Lomakkeen kenttien arvot
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // Viesti käyttäjälle (esim. virheilmoitus)
  const [message, setMessage] = useState("");

  // Suoritetaan, kun käyttäjä painaa KIRJAUDU
  function handleSubmit(event) {
    event.preventDefault(); // estetään sivun uudelleenlataus

    // Tarkistetaan, että molemmat kentät on täytetty
    if (!username || !password) {
      setMessage("Täytä käyttäjätunnus ja salasana.");
      return;
    }

    // Kirjautumisrajapinta (KA-04) puuttuu vielä, yhdistetään myöhemmin
    setMessage("Kirjautuminen yhdistetään backendiin myöhemmin.");
  }

  return (
    <div className="login-page">
      <form className="login-box" onSubmit={handleSubmit}>
        <h1 className="login-title">BOOKHUB</h1>

        <label htmlFor="username">Käyttäjätunnus:</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label htmlFor="password">Salasana:</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Näytetään viesti vain, jos sellainen on */}
        {message && <p className="login-message">{message}</p>}

        <button type="submit">KIRJAUDU</button>

        <Link to="/register" className="login-link">LUO UUSI TILI</Link>
      </form>
    </div>
  );
}

export default LoginPage;