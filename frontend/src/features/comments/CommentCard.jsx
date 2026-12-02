function CommentCard({ comment }) {
  return (
    <div className="comment-card">
      <p>{comment.comment_text}</p>

      <small>
        {new Date(
          comment.created_at
        ).toLocaleString("fi-FI")}
      </small>
    </div>
  );
}

export default CommentCard;