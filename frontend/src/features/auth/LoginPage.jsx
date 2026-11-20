// Ulkoasu käyttöliittymäluonnoksen mukaan.

// useState: muistaa, mitä käyttäjä kirjoittaa kenttiin
import { useState } from "react";
// Link: linkki toiselle sivulle ilman koko sivun uudelleenlatausta
import { Link } from "react-router-dom";
import "./LoginPage.css";
import authService from "../../services/authService";

function LoginPage() {
  // Lomakkeen kenttien arvot
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Viesti käyttäjälle (esim. virheilmoitus)
  const [message, setMessage] = useState("");

  // Suoritetaan, kun käyttäjä painaa KIRJAUDU
  async function handleSubmit(event) {
    event.preventDefault(); // estetään sivun uudelleenlataus

    // Tarkistetaan, että molemmat kentät on täytetty
    if (!email || !password) {
      setMessage("Täytä sähköposti ja salasana.");
      return;
    }

    // Kirjautuminen integroidaan backendiin
    try {
      const result = await authService.login({
        email,
        password,
      });

      localStorage.setItem(
        "bookhubToken",
        result.token
      )

      localStorage.setItem(
        "bookhubUser",
        result.user.username
      ) 
      
      setMessage("Kirjautuminen onnistui");

      console.log(result);
    } catch (error) {
      setMessage(error.message || "Kirjautuminen epäonnistui.");
    }
  }


  
  return (
    <div className="login-page">
      <form className="login-box" onSubmit={handleSubmit}>
        <h1 className="login-title">BOOKHUB</h1>

        <label htmlFor="username">Sähköposti:</label>
        <input
          id="email"
          type="text"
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

        {/* Näytetään viesti vain, jos sellainen on */}
        {message && <p className="login-message">{message}</p>}

        <button type="submit">KIRJAUDU</button>

        <Link to="/register" className="login-link">
          LUO UUSI TILI
        </Link>
      </form>
    </div>
  );
}

export default LoginPage;
