const pool = require('../config/db');

// Kirjan lisääminen tietokantaan
const createBook = async (req, res) => {

    console.log(req.user); // Debug-tulostus käyttäjätiedoista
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

        // Tarkistetaan löytyykö sama kirja jo tietokannasta
        const existingBook = await pool.query(
            `SELECT id
             FROM books
             WHERE LOWER(title) = LOWER($1)
             AND LOWER(author) = LOWER($2)`,
            [title, author]
        );

        if (existingBook.rows.length > 0) {
            return res.status(409).json({
                message: 'Kirja on jo olemassa.'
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
                open_library_id,
                created_by
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *`,
            [
                title,
                author,
                isbn || null,
                description || null,
                publication_year ?? null,
                cover_image || null,
                open_library_id || null,
                req.user.id // Käyttäjän ID, joka lisäsi kirjan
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