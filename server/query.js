const db = require('./config/db');

const sql = process.argv[2];

if (!sql) {
    console.log("Please provide a SQL query in quotes.");
    console.log('Example: node query.js "SELECT * FROM BOOKS"');
    process.exit(1);
}

async function runQuery() {
    try {
        const [rows] = await db.query(sql);
        console.table(rows);
    } catch (error) {
        console.error("Query Error:", error.message);
    } finally {
        process.exit(0);
    }
}

runQuery();
