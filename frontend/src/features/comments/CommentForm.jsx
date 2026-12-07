import { useState } from "react";
import commentService from "../../services/commentService";

function CommentForm({ reviewId, onCommentAdded }) {
  const [commentText, setCommentText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) {
      setError("Kommentti ei voi olla tyhjä.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await commentService.createComment(
        reviewId,
        commentText
      );

      setCommentText("");

      if (onCommentAdded) {
        onCommentAdded();
      }
    } catch (err) {
      setError(
        err.message || "Kommentin lisäys epäonnistui"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <textarea
        className="comment-form-textarea"
        value={commentText}
        onChange={(e) =>
          setCommentText(e.target.value)
        }
        placeholder="Kirjoita kommentti..."
        rows={3}
      />

      <br />

      <button
        className="primary-button"
        type="submit"
        disabled={loading}
      >
        {loading
          ? "Tallennetaan..."
          : "Lisää kommentti"}
      </button>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}
    </form>
  );
}

export default CommentForm;