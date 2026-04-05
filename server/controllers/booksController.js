const db = require('../config/db');

// Get all books with author names
exports.getAllBooks = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT B.*, A.name as author_name 
            FROM BOOKS B 
            LEFT JOIN AUTHORS A ON B.author_id = A.author_id
        `);
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add a new book
exports.addBook = async (req, res) => {
    const { title, author_id, published_year, total_copies } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO BOOKS (title, author_id, published_year, total_copies, available_copies) VALUES (?, ?, ?, ?, ?)',
            [title, author_id, published_year, total_copies, total_copies]
        );
        res.status(201).json({ message: 'Book added successfully', book_id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get a single book by ID
exports.getBookById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM BOOKS WHERE book_id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Book not found' });
        res.status(200).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update a book
exports.updateBook = async (req, res) => {
    const { title, author_id, published_year, total_copies, available_copies } = req.body;
    try {
        await db.query(
            'UPDATE BOOKS SET title = ?, author_id = ?, published_year = ?, total_copies = ?, available_copies = ? WHERE book_id = ?',
            [title, author_id, published_year, total_copies, available_copies, req.params.id]
        );
        res.status(200).json({ message: 'Book updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete a book
exports.deleteBook = async (req, res) => {
    try {
        await db.query('DELETE FROM BOOKS WHERE book_id = ?', [req.params.id]);
        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
