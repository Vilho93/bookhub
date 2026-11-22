const express = require("express");
const router = express.Router();

const {
  createReview,
  getReviews
} = require("../controllers/reviewController");

const authenticateToken = require(
  "../middleware/authenticateToken"
);

router.get("/", authenticateToken, getReviews);
router.post("/", authenticateToken, createReview);

module.exports = router;