const express = require("express");
const router = express.Router();

const {
  createComment,
  getCommentsByReview,
  updateComment,
  deleteComment
} = require("../controllers/commentController");

const authenticateToken = require(
  "../middleware/authenticateToken"
);

router.post("/", authenticateToken, createComment);

router.get(
  "/review/:reviewId",
  getCommentsByReview
);

router.put(
  "/:id",
  authenticateToken,
  updateComment
);

router.delete(
  "/:id",
  authenticateToken,
  deleteComment
);

module.exports = router;