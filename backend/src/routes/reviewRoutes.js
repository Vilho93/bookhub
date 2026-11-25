const express = require("express");
const router = express.Router();

const {
  createReview,
  getReviews,
  updateReview,
  deleteReview
} = require("../controllers/reviewController");

const authenticateToken = require(
  "../middleware/authenticateToken"
);

router.get("/", authenticateToken, getReviews);
router.post("/", authenticateToken, createReview);
router.put("/:id", authenticateToken, updateReview);
router.delete("/:id", authenticateToken, deleteReview);

module.exports = router;