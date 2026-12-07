const express = require("express");
const router = express.Router();

const {
  createComment,
  getCommentsByReview,
  getMyComments,
  updateComment,
  deleteComment
} = require("../controllers/commentController");

const authenticateToken = require(
  "../middleware/authenticateToken"
);

router.post("/", authenticateToken, createComment);

// PR-07: kirjautuneen käyttäjän omat kommentit
router.get("/me", authenticateToken, getMyComments);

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