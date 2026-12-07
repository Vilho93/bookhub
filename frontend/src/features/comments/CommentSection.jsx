import { useState, useEffect } from "react";
import commentService from "../../services/commentService";
import CommentCard from "./CommentCard";
import CommentForm from "./CommentForm";
import "./CommentSection.css";

function CommentSection({ reviewId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadComments = async () => {
    try {
      setLoading(true);

      const data =
        await commentService.getCommentsByReview(
          reviewId
        );

      setComments(data);
      setError("");
    } catch (err) {
      setError(
        err.message || "Kommenttien haku epäonnistui"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (reviewId) {
      loadComments();
    }
  }, [reviewId]);

  return (
    <div className="comment-section">
      <h4>Kommentit</h4>

      <CommentForm
        reviewId={reviewId}
        onCommentAdded={loadComments}
      />

      {loading && (
        <p>Ladataan kommentteja...</p>
      )}

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {!loading &&
        !error &&
        comments.length === 0 && (
          <p>Ei vielä kommentteja.</p>
        )}

      {!loading &&
        comments.map((comment) => (
          <CommentCard
            key={comment.id}
            comment={comment}
          />
        ))}
    </div>
  );
}

export default CommentSection;