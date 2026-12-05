import { useState } from "react";
import reviewService from "../../services/reviewService";
import "./ReviewForm.css";

function ReviewForm({ bookId }) {
  // Tallennetaan käyttäjän valitsema arvosana
  const [rating, setRating] = useState(1);

  // Tallennetaan käyttäjän kirjoittama arvostelu
  const [reviewText, setReviewText] = useState("");

  // Tallennetaan mahdollinen virheviesti
  const [errorMessage, setErrorMessage] = useState("");

  // Tallennetaan onnistumisviesti
  const [successMessage, setSuccessMessage] = useState("");

// Kutsutaan kun lomake lähetetään
const handleSubmit = async (event) => {
  // Estää sivun uudelleenlatauksen
  event.preventDefault();

  try {
    // Muodostetaan backendille lähetettävä data
    const reviewData = {
      bookId,
      rating,
      reviewText
    };

    // Lähetetään arvostelu backendille
  const response = await reviewService.createReview(
    reviewData
);

// Tyhjennetään mahdollinen vanha virheviesti
  setErrorMessage("");

// Näytetään onnistumisviesti käyttäjälle
  setSuccessMessage("Arvostelu tallennettu onnistuneesti!");

// Tyhjennetään lomake
  setRating(1);
  setReviewText("");

console.log(
  "Arvostelu tallennettu:",
  response
);

  } catch (error) {
  // Poistetaan mahdollinen vanha onnistumisviesti
  setSuccessMessage("");

  // Näytetään virhe käyttäjälle
  setErrorMessage(error.message);

  console.error(
    "Arvostelun tallennus epäonnistui:",
    error.message
  );
  }
};

  return (
      <form
        className="review-form"
        onSubmit={handleSubmit}
      >
      <h3>Lisää arvostelu</h3>

      {successMessage && (
        <p className="review-success">
      {successMessage}
      </p>
      )}

      {errorMessage && (
      <p className="review-error">
      {errorMessage}
      </p>
      )}

      <label htmlFor="rating">
        Arvosana
      </label>

      <select
        className="review-form-select"
        id="rating"
        value={rating}
        onChange={(event) =>
          setRating(Number(event.target.value))
        }
      >
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
        <option value={4}>4</option>
        <option value={5}>5</option>
      </select>

      <label htmlFor="reviewText">
        Arvostelu
      </label>

      <textarea
        className="review-form-textarea"
        id="reviewText"
        value={reviewText}
        onChange={(event) =>
          setReviewText(event.target.value)
        }
        rows={5}
      />

      <button
        className="review-form-button"
        type="submit"
      >
        Lähetä arvostelu
      </button>
      </form>
  );
}

export default ReviewForm;