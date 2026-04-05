const db = require('../config/db');

// Get all borrows
exports.getAllBorrows = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT L.*, B.title as book_title, M.full_name as member_name 
            FROM borrow L
            JOIN BOOKS B ON L.book_id = B.book_id
            JOIN MEMBERS M ON L.member_id = M.member_id
        `);
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create a new borrow (Borrow a book)
exports.createBorrow = async (req, res) => {
    const { book_id, member_id, due_date } = req.body;
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        // Check availability
        const [books] = await connection.query('SELECT available_copies FROM BOOKS WHERE book_id = ?', [book_id]);
        if (books.length === 0) throw new Error('Book not found');
        if (books[0].available_copies <= 0) throw new Error('No copies available');

        // Create borrow record
        const [result] = await connection.query(
            'INSERT INTO borrow (book_id, member_id, due_date, status) VALUES (?, ?, ?, "borrowed")',
            [book_id, member_id, due_date]
        );

        // Update availability
        await connection.query('UPDATE BOOKS SET available_copies = available_copies - 1 WHERE book_id = ?', [book_id]);

        await connection.commit();
        res.status(201).json({ message: 'Book borrowed successfully', loan_id: result.insertId });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
};

// Return a book
exports.returnBook = async (req, res) => {
    const loan_id = req.params.id;
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        // Get borrow details
        const [borrows] = await connection.query('SELECT book_id, status FROM borrow WHERE loan_id = ?', [loan_id]);
        if (borrows.length === 0) throw new Error('Borrow record not found');
        if (borrows[0].status === 'returned') throw new Error('Book already returned');

        // Update borrow
        await connection.query(
            'UPDATE borrow SET return_date = CURRENT_DATE, status = "returned" WHERE loan_id = ?',
            [loan_id]
        );

        // Update availability
        await connection.query('UPDATE BOOKS SET available_copies = available_copies + 1 WHERE book_id = ?', [borrows[0].book_id]);

        await connection.commit();
        res.status(200).json({ message: 'Book returned successfully' });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ error: error.message });
    } finally {
        connection.release();
    }
};
