const express = require('express');
const router = express.Router();
const borrowsController = require('../controllers/borrowsController'); // We will rename the file later

// Routes for /api/borrows
router.get('/', borrowsController.getAllBorrows);
router.post('/add', borrowsController.createBorrow);
router.put('/return/:id', borrowsController.returnBook);

module.exports = router;
