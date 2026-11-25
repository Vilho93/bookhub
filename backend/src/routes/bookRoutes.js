
const express = require('express');
const router = express.Router();

const { createBook, updateBook, deleteBook } = require('../controllers/bookController');

// Kirjan lisääminen
const authenticateToken =
  require("../middleware/authenticateToken");

router.post(
  "/",
  authenticateToken,
  createBook
);

// Kirjan muokkaaminen
router.put(
  "/:id",
  authenticateToken,
  updateBook
);

// Kirjan poistaminen
router.delete(
  "/:id",
  authenticateToken,
  deleteBook
);

module.exports = router;