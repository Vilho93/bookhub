
const pool = require('../config/db');

// Kirjan lisääminen tietokantaan
const createBook = async (req, res) => {
    try {
        const {
            title,
            author,
            isbn,
            description,
            publication_year,
            cover_image,
            open_library_id
        } = req.body;

        // Tarkistetaan pakolliset kentät
        if (!title || !author) {
            return res.status(400).json({
                message: 'Kirjan nimi ja kirjailija ovat pakollisia.'
            });
        }

        // Tallennetaan kirja tietokantaan
        const result = await pool.query(
            `INSERT INTO books (
                title,
                author,
                isbn,
                description,
                publication_year,
                cover_image,
                open_library_id
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [
                title,
                author,
                isbn || null,
                description || null,
                publication_year ?? null,
                cover_image || null,
                open_library_id || null
            ]
        );

        // Palautetaan lisätty kirja
        res.status(201).json({
            message: 'Kirja lisättiin onnistuneesti.',
            book: result.rows[0]
        });

    } catch (error) {
        console.error('Kirjan lisääminen epäonnistui:', error.message);

        res.status(500).json({
            message: 'Kirjan lisääminen epäonnistui.'
        });
    }
};

module.exports = {
    createBook
};
