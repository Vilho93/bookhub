
const express = require('express');
const router = express.Router();

const { createBook } = require('../controllers/bookController');

// Kirjan lisääminen
router.post('/', createBook);

module.exports = router;
