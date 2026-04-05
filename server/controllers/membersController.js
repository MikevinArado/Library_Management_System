const db = require('../config/db');

// Get all members
exports.getAllMembers = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM MEMBERS');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add a new member
exports.addMember = async (req, res) => {
    const { full_name, email } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO MEMBERS (full_name, email) VALUES (?, ?)',
            [full_name, email]
        );
        res.status(201).json({ message: 'Member added successfully', member_id: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get member by ID
exports.getMemberById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM MEMBERS WHERE member_id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Member not found' });
        res.status(200).json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update a member
exports.updateMember = async (req, res) => {
    const { full_name, email } = req.body;
    try {
        await db.query(
            'UPDATE MEMBERS SET full_name = ?, email = ? WHERE member_id = ?',
            [full_name, email, req.params.id]
        );
        res.status(200).json({ message: 'Member updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete a member
exports.deleteMember = async (req, res) => {
    try {
        await db.query('DELETE FROM MEMBERS WHERE member_id = ?', [req.params.id]);
        res.status(200).json({ message: 'Member deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
