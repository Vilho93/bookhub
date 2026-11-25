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
// Kirjan muokkaaminen
const updateBook = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            author,
            isbn,
            description,
            publication_year,
            cover_image,
            open_library_id
        } = req.body;

        // Tarkistetaan löytyykö kirja
        const existingBook = await pool.query(
            'SELECT * FROM books WHERE id = $1',
            [id]
        );

        if (existingBook.rows.length === 0) {
            return res.status(404).json({
                message: 'Kirjaa ei löytynyt.'
            });
        }

        const result = await pool.query(
            `UPDATE books
             SET
                title = $1,
                author = $2,
                isbn = $3,
                description = $4,
                publication_year = $5,
                cover_image = $6,
                open_library_id = $7
             WHERE id = $8
             RETURNING *`,
            [
                title,
                author,
                isbn || null,
                description || null,
                publication_year ?? null,
                cover_image || null,
                open_library_id || null,
                id
            ]
        );

        res.status(200).json({
            message: 'Kirja päivitettiin onnistuneesti.',
            book: result.rows[0]
        });

    } catch (error) {
        console.error('Kirjan päivittäminen epäonnistui:', error.message);

        res.status(500).json({
            message: 'Kirjan päivittäminen epäonnistui.'
        });
    }
};
// Kirjan poistaminen
const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM books WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Kirjaa ei löytynyt.'
            });
        }

        res.status(200).json({
            message: 'Kirja poistettiin onnistuneesti.',
            book: result.rows[0]
        });

    } catch (error) {
        console.error('Kirjan poistaminen epäonnistui:', error.message);

        res.status(500).json({
            message: 'Kirjan poistaminen epäonnistui.'
        });
    }
};
module.exports = {
    createBook,
    updateBook,
    deleteBook
};