
const express = require('express');
const router = express.Router();

const { createBook, getBooks } = require('../controllers/bookController');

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

module.exports = router;