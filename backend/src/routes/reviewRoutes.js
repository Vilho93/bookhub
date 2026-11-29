const express = require("express");
const router = express.Router();

const {
  createReview,
  getReviews,
  getReviewsByBook,
  updateReview,
  deleteReview
} = require("../controllers/reviewController");

const authenticateToken = require(
  "../middleware/authenticateToken"
);

router.get("/", authenticateToken, getReviews);
router.get(
  "/book/:bookId",
  getReviewsByBook
);
router.post("/", authenticateToken, createReview);
router.put("/:id", authenticateToken, updateReview);
router.delete("/:id", authenticateToken, deleteReview);

module.exports = router;