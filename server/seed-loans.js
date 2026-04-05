const db = require('./config/db');

async function seedLoans() {
    console.log("Starting borrow seeding...");
    
    // Fetch 25 members
    const [members] = await db.query('SELECT member_id, full_name FROM MEMBERS LIMIT 25');
    
    // Fetch available books
    const [books] = await db.query('SELECT book_id, title, available_copies FROM BOOKS WHERE available_copies > 0');
    
    if (members.length === 0 || books.length === 0) {
        console.error("Not enough members or books to seed loans.");
        process.exit(1);
    }

    let loansCreated = 0;
    const due_date = new Date();
    due_date.setDate(due_date.getDate() + 14); // Due in 14 days
    const formattedDueDate = due_date.toISOString().split('T')[0];

    for (let i = 0; i < members.length; i++) {
        const member = members[i];
        const book = books[i % books.length]; // Cycle through books if more members than books

        const connection = await db.getConnection();
        try {
            await connection.beginTransaction();

            // Check if book still has copies (double check)
            const [bookCheck] = await connection.query('SELECT available_copies FROM BOOKS WHERE book_id = ?', [book.book_id]);
            if (bookCheck[0].available_copies > 0) {
                // Create loan
                await connection.query(
                    'INSERT INTO borrow (book_id, member_id, due_date, status) VALUES (?, ?, ?, "borrowed")',
                    [book.book_id, member.member_id, formattedDueDate]
                );

                // Update book availability
                await connection.query(
                    'UPDATE BOOKS SET available_copies = available_copies - 1 WHERE book_id = ?',
                    [book.book_id]
                );

                await connection.commit();
                loansCreated++;
                // console.log(`Created loan: ${member.full_name} borrowed "${book.title}"`);
            } else {
                await connection.rollback();
                // console.log(`Skipping: "${book.title}" has no copies left.`);
            }
        } catch (error) {
            await connection.rollback();
            console.error(`Error creating loan for ${member.full_name}:`, error.message);
        } finally {
            connection.release();
        }
    }

    console.log(`Finished! Created ${loansCreated} borrow records.`);
    process.exit(0);
}

seedLoans();
