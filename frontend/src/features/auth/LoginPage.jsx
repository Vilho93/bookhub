import { useState, useEffect } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import "./LoginPage.css";

import authService
  from "../../services/authService";

function LoginPage() {

  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [message, setMessage] =
    useState("");

  useEffect(() => {

    const token =
      localStorage.getItem(
        "bookhubToken"
      );

    if (token) {
      navigate("/");
    }

  }, [navigate]);

  async function handleSubmit(
    event
  ) {

    event.preventDefault();

    if (!email || !password) {

      setMessage(
        "Täytä sähköposti ja salasana."
      );

      return;
    }

    try {

      const result =
        await authService.login({
          email,
          password
        });

      localStorage.setItem(
        "bookhubToken",
        result.token
      );

      localStorage.setItem(
        "bookhubUser",
        result.user.username
      );

      setMessage(
        "Kirjautuminen onnistui"
      );

      navigate("/");

    } catch (error) {

      setMessage(
        error.message ||
        "Kirjautuminen epäonnistui."
      );

    }
  }

  return (
    <div className="login-page">

      <form
        className="login-box"
        onSubmit={handleSubmit}
      >

        <h1 className="login-title">
          BOOKHUB
        </h1>

        <label htmlFor="email">
          Sähköposti:
        </label>

        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <label htmlFor="password">
          Salasana:
        </label>

        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        {message && (
          <p className="login-message">
            {message}
          </p>
        )}

        <button type="submit">
          KIRJAUDU
        </button>

        <Link
          to="/register"
          className="login-link"
        >
          LUO UUSI TILI
        </Link>

      </form>

    </div>
  );
}

export default LoginPage;