const db = require('../config/db');

// Get all authors
exports.getAllAuthors = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM AUTHORS');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add a new author
exports.addAuthor = async (req, res) => {
    const { name, bio } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO AUTHORS (name, bio) VALUES (?, ?)',
            [name, bio]
        );
        res.status(201).json({ message: 'Author added successfully', author_id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get author by ID
exports.getAuthorById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM AUTHORS WHERE author_id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Author not found' });
        res.status(200).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update an author
exports.updateAuthor = async (req, res) => {
    const { name, bio } = req.body;
    try {
        await db.query(
            'UPDATE AUTHORS SET name = ?, bio = ? WHERE author_id = ?',
            [name, bio, req.params.id]
        );
        res.status(200).json({ message: 'Author updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete an author
exports.deleteAuthor = async (req, res) => {
    try {
        await db.query('DELETE FROM AUTHORS WHERE author_id = ?', [req.params.id]);
        res.status(200).json({ message: 'Author deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
