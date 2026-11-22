
const express = require('express');
const router = express.Router();

const { createBook } = require('../controllers/bookController');

// Kirjan lisääminen
const authenticateToken =
  require("../middleware/authenticateToken");

router.post(
  "/",
  authenticateToken,
  createBook
);

module.exports = router;