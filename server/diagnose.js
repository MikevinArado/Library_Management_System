const db = require('./config/db');

async function diagnose() {
    console.log('--- Starting System Diagnosis ---');
    try {
        // 1. Check Connection
        console.log('Checking database connection...');
        await db.query('SELECT 1');
        console.log('✅ Database connection successful.');

        // 2. Check if AUTHORS table exists
        console.log('Checking for AUTHORS table...');
        const [tables] = await db.query("SHOW TABLES LIKE 'AUTHORS'");
        if (tables.length === 0) {
            console.log('❌ AUTHORS table missing. Please run "npm run init-db".');
            return;
        }
        console.log('✅ AUTHORS table exists.');

        // 3. Check for data
        const [rows] = await db.query('SELECT COUNT(*) as count FROM AUTHORS');
        console.log(`Current author count: ${rows[0].count}`);

        if (rows[0].count === 0) {
            console.log('Adding a test author...');
            await db.query('INSERT INTO AUTHORS (name, bio) VALUES (?, ?)', ['Test Author', 'This is a diagnostic test author.']);
            console.log('✅ Test author added.');
        }

        console.log('--- Diagnosis Complete: System is ready! ---');
    } catch (error) {
        console.error('❌ Diagnosis failed:', error.message);
        if (error.code === 'ER_BAD_DB_ERROR') {
            console.log('Hint: The database does not exist. Run "npm run init-db" first.');
        } else if (error.code === 'ECONNREFUSED') {
            console.log('Hint: MySQL server is not running or port is incorrect.');
        }
    } finally {
        process.exit();
    }
}

diagnose();
