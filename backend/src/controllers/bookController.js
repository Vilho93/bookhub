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

module.exports = {
    createBook
};

// Kaikkien kirjojen hakeminen (KI-07 Kirjalistaus)
// Julkinen: kirjalistan voi nähdä myös kirjautumatta
const getBooks = async (req, res) => {
    try {
        // Haetaan uusimmat kirjat ensin
        const result = await pool.query(
            `SELECT id, title, author, publication_year, isbn, cover_image, created_at
             FROM books
             ORDER BY created_at DESC`
        );
        // Palautetaan kirjat listana
        res.status(200).json(result.rows);

    } catch (error) {
        console.error('Kirjojen hakeminen epäonnistui:', error.message);

        res.status(500).json({
            message: 'Kirjojen hakeminen epäonnistui.'
        });
    }
};
// Yhden kirjan hakeminen id perusteella
// Julkinen: kirjan tiedot voi nähdä myös kirjautumatta
const getBookById = async (req, res) => {
    try {
        const { id } = req.params; // id tulee osoitteesta, esim. /api/books/695002dc-...

        const result = await pool.query(
            `SELECT id, title, author, publication_year, isbn, description, cover_image, created_at
             FROM books
             WHERE id = $1`,
            [id]
        );

        // Jos kirjaa ei löydy palautetaan 404
        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Kirjaa ei löytynyt.'
            });
        }

        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.error('Kirjan hakeminen epäonnistui:', error.message);

        res.status(500).json({
            message: 'Kirjan hakeminen epäonnistui.'
        });
    }
};

module.exports = {
    createBook,
    getBooks,
    getBookById
};