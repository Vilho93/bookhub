import {
  useState,
  useEffect
} from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import "./LoginPage.css";

import authService
  from "../../services/authService";

function RegisterPage() {

  const navigate =
    useNavigate();

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword
  ] = useState("");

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

    if (
      !username ||
      !email ||
      !password ||
      !confirmPassword
    ) {

      setMessage(
        "Täytä kaikki kentät."
      );

      return;
    }

    if (
      password !== confirmPassword
    ) {

      setMessage(
        "Salasanat eivät täsmää."
      );

      return;
    }

    try {

      const result =
        await authService.register({
          username,
          email,
          password,
        });

      setMessage(
        `Käyttäjä ${result.username} luotu onnistuneesti`
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {

      setMessage(
        error.message ||
        "Rekisteröityminen epäonnistui."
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

        <label htmlFor="username">
          Käyttäjätunnus:
        </label>

        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
        />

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

        <label htmlFor="confirmPassword">
          Vahvista salasana:
        </label>

        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(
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
          LUO UUSI TILI
        </button>

        <Link
          to="/login"
          className="login-link"
        >
          Onko sinulla jo tili? Kirjaudu
        </Link>

      </form>

    </div>
  );
}

export default RegisterPage;