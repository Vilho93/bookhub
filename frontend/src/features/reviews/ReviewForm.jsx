import { useState } from "react";
import reviewService from "../../services/reviewService";

function ReviewForm({ bookId }) {
  // Tallennetaan käyttäjän valitsema arvosana
  const [rating, setRating] = useState(1);

  // Tallennetaan käyttäjän kirjoittama arvostelu
  const [reviewText, setReviewText] = useState("");

  // Kutsutaan kun lomake lähetetään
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
    alert("Arvostelu tallennettu onnistuneesti!");

    setRating(1); // lomake palautuu alkuun onnistuneen arvostelun jälkeen
    setReviewText("");

    console.log(
      "Arvostelu tallennettu:",
      response
    );

  } catch (error) {
    console.error(
      "Arvostelun tallennus epäonnistui:",
      error.message
    );
  }
};

  return (
    <form onSubmit={handleSubmit}>
      <h3>Lisää arvostelu</h3>

      <label htmlFor="rating">
        Arvosana
      </label>

      <select
        id="rating"
        value={rating}
        onChange={(event) => setRating(Number(event.target.value))}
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
        id="reviewText"
        value={reviewText}
        onChange={(event) => setReviewText(event.target.value)}
        rows={5}
      />

      <button type="submit">
        Lähetä arvostelu
      </button>
    </form>
  );
}

export default ReviewForm;