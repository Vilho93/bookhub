const express = require("express");

const router = express.Router();

const authenticateToken =
  require("../middleware/authenticateToken");

const {
  createReadingStatus,
  updateReadingStatus,
  getReadingStatuses,
    deleteReadingStatus,
  getReadingStatusByBookId
} = require(
  "../controllers/readingController"
);

router.post(
  "/",
  authenticateToken,
  createReadingStatus
);

router.get(
  "/:bookId",
  authenticateToken,
  getReadingStatusByBookId
);

router.put(
  "/:bookId",
  authenticateToken,
  updateReadingStatus
);

router.get(
  "/",
  authenticateToken,
  getReadingStatuses
);

router.delete(
  "/:bookId",
  authenticateToken,
  deleteReadingStatus
);

module.exports = router;