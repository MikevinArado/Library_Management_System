const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Import Routes
const booksRoutes = require('./routes/books');
const authorsRoutes = require('./routes/authors');
const membersRoutes = require('./routes/members');
const borrowsRoutes = require('./routes/borrows');

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the "client" directory
app.use(express.static(path.join(__dirname, '../client')));

// Routes
app.use('/api/books', booksRoutes);
app.use('/api/authors', authorsRoutes);
app.use('/api/members', membersRoutes);
app.use('/api/borrows', borrowsRoutes);

// Root route: Serve the client/index.html file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`\x1b[32m%s\x1b[0m`, `✔ Library Management System is online!`);
    console.log(`\x1b[36m%s\x1b[0m`, `➜  Local:   http://localhost:${PORT}/`);
    console.log(`\x1b[33m%s\x1b[0m`, `Press Ctrl+C to stop the server`);
});
