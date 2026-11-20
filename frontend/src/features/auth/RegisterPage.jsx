//rekisteröitymissivu (KA-06)
// Ulkoasu sama kuin kirjautumissivulla .

import { useState } from "react";
import { Link } from "react-router-dom";
// Käytetään samoja tyylejä kuin kirjautumissivulla
import "./LoginPage.css";
import authService from "../../services/authService";

function RegisterPage() {
  // Lomakkeen kenttien arvot
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // Viesti käyttäjälle (virhe tai onnistuminen)
  const [message, setMessage] = useState("");

  // Suoritetaan, kun käyttäjä painaa LUO UUSI TILI
  async function handleSubmit(event) {
    event.preventDefault(); // estetään sivun uudelleenlataus

    // Kaikki kentät ovat pakollisia (sama sääntö kuin backendissä)
    if (!username || !email || !password || !confirmPassword) {
      setMessage("Täytä kaikki kentät.");
      return;
    }

    // Salasanan vahvistus: molempien kenttien pitää olla samat
    if (password !== confirmPassword) {
      setMessage("Salasanat eivät täsmää.");
      return;
    }

    // Rekisteröitymisrajapintaan yhdistäminen
    try {
      const result = await authService.register({
        username,
        email,
        password,
      });

      setMessage(`Käyttäjä ${result.username} luotu onnistuneesti`);
    } catch (error) {
      setMessage(error.message || "Rekisteröityminen epäonnistui.");
    }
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

        <label htmlFor="email">Sähköposti:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Salasana:</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label htmlFor="confirmPassword">Vahvista salasana:</label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {/* Näytetään viesti vain, jos sellainen on */}
        {message && <p className="login-message">{message}</p>}

        <button type="submit">LUO UUSI TILI</button>

        <Link to="/login" className="login-link">
          Onko sinulla jo tili? Kirjaudu
        </Link>
      </form>
    </div>
  );
}

export default RegisterPage;
