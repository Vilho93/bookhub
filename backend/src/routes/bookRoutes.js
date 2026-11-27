
const express = require('express');
const router = express.Router();

const {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook
} = require('../controllers/bookController');

// Kirjan lisääminen
const authenticateToken =
  require("../middleware/authenticateToken");

router.post(
  "/",
  authenticateToken,
  createBook
);
// Kaikkien kirjojen haku (julkinen, ei vaadi kirjautumista)
router.get("/", getBooks);
// Yhden kirjan haku id:n perusteella (julkinen)
router.get("/:id", getBookById);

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