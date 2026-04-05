const mysql = require('mysql2/promise');
require('dotenv').config();

async function addAuthor() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'library_management'
    });

    try {
        const [result] = await connection.execute(
            'INSERT INTO AUTHORS (name, bio) VALUES (?, ?)',
            ['Mikevin', 'pogi']
        );
        console.log(`Author added successfully. ID: ${result.insertId}`);
    } catch (error) {
        console.error('Error adding author:', error.message);
    } finally {
        await connection.end();
    }
}

addAuthor();
