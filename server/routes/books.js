const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

// Routes for /api/books
router.get('/', booksController.getAllBooks);
router.post('/', booksController.addBook);
router.get('/:id', booksController.getBookById);
router.put('/:id', booksController.updateBook);
router.delete('/:id', booksController.deleteBook);

module.exports = router;
