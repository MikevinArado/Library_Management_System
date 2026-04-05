const db = require('./config/db');

const members = [
    ["Liam Cruz", "liamcruz82@gmail.com", "2023-01-12"],
    ["Sofia Reyes", "sofiareyes17@gmail.com", "2022-03-05"],
    ["Noah Santos", "noahsantos44@gmail.com", "2024-07-21"],
    ["Mia Garcia", "miagarcia09@gmail.com", "2021-11-03"],
    ["Ethan Lopez", "ethanlopez76@gmail.com", "2025-02-14"],
    ["Ava Mendoza", "avamendoza33@gmail.com", "2022-08-29"],
    ["Lucas Torres", "lucastorres58@gmail.com", "2023-12-10"],
    ["Isabella Ramos", "isabellaramos22@gmail.com", "2021-04-07"],
    ["Mason Flores", "masonflores90@gmail.com", "2024-06-18"],
    ["Chloe Bautista", "chloebautista11@gmail.com", "2023-09-25"],
    ["James Navarro", "jamesnavarro67@gmail.com", "2022-01-30"],
    ["Emily Castillo", "emilycastillo05@gmail.com", "2025-05-09"],
    ["Benjamin Aquino", "benaquino88@gmail.com", "2023-10-14"],
    ["Harper Villanueva", "harpervillanueva19@gmail.com", "2022-07-02"],
    ["Elijah Herrera", "elijahherrera55@gmail.com", "2024-03-11"],
    ["Amelia Vega", "ameliavega77@gmail.com", "2021-12-22"],
    ["Logan Delgado", "logandelgado28@gmail.com", "2023-08-06"],
    ["Evelyn Salazar", "evelynsalazar66@gmail.com", "2025-02-17"],
    ["Alexander Dominguez", "alexdominguez31@gmail.com", "2022-06-01"],
    ["Abigail Padilla", "abigailpadilla42@gmail.com", "2024-09-13"],
    ["Daniel Gutierrez", "danielgutierrez59@gmail.com", "2023-04-20"],
    ["Ella Ortega", "ellaortega03@gmail.com", "2021-11-08"],
    ["Matthew Chavez", "matthewchavez21@gmail.com", "2024-07-27"],
    ["Scarlett Ponce", "scarlettponce74@gmail.com", "2022-01-15"],
    ["Joseph Robles", "josephrobles60@gmail.com", "2025-03-19"],
    ["Grace Figueroa", "gracefigueroa18@gmail.com", "2023-10-04"],
    ["Samuel Cortez", "samuelcortez95@gmail.com", "2022-05-23"],
    ["Victoria Espinoza", "victoriaespinoza12@gmail.com", "2024-08-30"],
    ["David Valdez", "davidvaldez47@gmail.com", "2021-12-05"],
    ["Lily Cabrera", "lilycabrera26@gmail.com", "2023-02-09"],
    ["Andrew Aguilar", "andrewaguilar83@gmail.com", "2025-06-14"],
    ["Hannah Nunez", "hannahnunez39@gmail.com", "2022-09-07"],
    ["Joshua Rojas", "joshuarojas91@gmail.com", "2024-01-28"],
    ["Zoe Camacho", "zoecamacho15@gmail.com", "2023-04-12"],
    ["Christopher Dela Cruz", "chrisdelacruz72@gmail.com", "2021-11-19"],
    ["Natalie Miranda", "nataliemiranda06@gmail.com", "2024-07-08"],
    ["Anthony Rosales", "anthonyrosales53@gmail.com", "2022-03-02"],
    ["Aria Zamora", "ariazamora20@gmail.com", "2023-08-11"],
    ["Ryan Alvarado", "ryanalvarado69@gmail.com", "2024-12-27"],
    ["Stella Montoya", "stellamontoya34@gmail.com", "2021-05-16"],
    ["Kevin Solis", "kevinsolis81@gmail.com", "2023-02-25"],
    ["Layla Fuentes", "laylafuentes07@gmail.com", "2022-10-31"],
    ["Brian Cisneros", "briancisneros62@gmail.com", "2024-06-03"],
    ["Aurora Beltran", "aurorabeltran24@gmail.com", "2025-01-06"],
    ["Justin Galvez", "justingalvez50@gmail.com", "2023-04-28"],
    ["Penelope Sarmiento", "penelopesarmiento13@gmail.com", "2021-09-18"],
    ["Aaron Ocampo", "aaronocampo97@gmail.com", "2022-07-12"],
    ["Claire Abad", "claireabad36@gmail.com", "2024-11-24"],
    ["Nathan Labra", "nathanlabra45@gmail.com", "2023-03-06"],
    ["Daisy Yabut", "daisyyabut29@gmail.com", "2025-08-02"]
];

async function seed() {
    console.log("Starting member seed...");
    let added = 0;
    let errors = 0;

    for (const [name, email, date] of members) {
        try {
            await db.query(
                'INSERT INTO MEMBERS (full_name, email, join_date) VALUES (?, ?, ?)',
                [name, email, date]
            );
            added++;
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                console.log(`Skipping existing member: ${email}`);
            } else {
                console.error(`Error adding ${email}:`, error.message);
                errors++;
            }
        }
    }

    console.log(`Finished! Added ${added} members. Errors: ${errors}`);
    process.exit(0);
}

seed();
