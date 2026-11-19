
const express = require('express');
const pool = require('./config/db');
const authRoutes = require("./routes/authRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

app.use("/api/auth", authRoutes);

// Testireitti
app.get('/', (req, res) => {
    res.send('BookHub backend toimii!');
});

// Testataan PostgreSQL-yhteys API-reitin kautta
app.get('/api/db-test', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');

        res.json({
            message: 'PostgreSQL-yhteys toimii!',
            databaseTime: result.rows[0].now
        });
    } catch (error) {
        console.error('Tietokantatesti epäonnistui:', error.message);
        res.status(500).json({
            message: 'Tietokantayhteys epäonnistui.'
        });
    }
});

// Käynnistetään palvelin
app.listen(PORT, () => {
    console.log(`BookHub backend käynnissä portissa ${PORT}`);
});
