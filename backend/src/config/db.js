
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

// Testataan tietokantayhteys
pool.connect()
    .then(client => {
        console.log('PostgreSQL-yhteys onnistui!');
        client.release();
    })
    .catch(error => {
        console.error('PostgreSQL-yhteys epäonnistui:', error.message);
    });

module.exports = pool;
