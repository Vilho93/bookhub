const pool = require("../config/db");

const createReadingStatus = async (req, res) => {
  try {
    const { book_id, status, start_date, end_date } = req.body;

    const allowedStatuses = [
      "want_to_read",
      "reading",
      "finished",
      "abandoned",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Virheellinen status.",
      });
    }

    if (start_date && end_date && new Date(end_date) < new Date(start_date)) {
      return res.status(400).json({
        message: "Lopetuspäivä ei voi olla ennen aloituspäivää.",
      });
    }

    const result = await pool.query(
      `
      INSERT INTO reading_status (
        user_id,
        book_id,
        status,
        start_date,
        end_date
      )
      VALUES ($1, $2, $3, $4, $5)
            RETURNING *
      `,
      [req.user.id, book_id, status, start_date, end_date],
    );

    res.status(201).json({
      message: "Lukutila luotu.",
      readingStatus: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Lukutilan luonti epäonnistui.",
    });
  }
};

const updateReadingStatus = async (req, res) => {
  try {
    const { bookId } = req.params;

    const { status, start_date, end_date } = req.body;

    const allowedStatuses = [
      "want_to_read",
      "reading",
      "finished",
      "abandoned",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Virheellinen status.",
      });
    }

    if (start_date && end_date && new Date(end_date) < new Date(start_date)) {
      return res.status(400).json({
        message: "Lopetuspäivä ei voi olla ennen aloituspäivää.",
      });
    }

    const existingStatus = await pool.query(
      `
    SELECT *
    FROM reading_status
    WHERE
      user_id = $1
      AND book_id = $2
    `,
      [req.user.id, bookId],
    );

    if (existingStatus.rows.length === 0) {
      return res.status(404).json({
        message: "Lukutilaa ei löytynyt.",
      });
    }


    const result = await pool.query(
      `
        UPDATE reading_status
  SET
  status = $1,
  start_date = $2,
  end_date = $3,
  updated_at = CURRENT_TIMESTAMP
        WHERE
          user_id = $4
          AND book_id = $5
        RETURNING *
        `,
      [status, start_date, end_date, req.user.id, bookId],
    );

    res.status(200).json({
      message: "Lukutila päivitetty.",
      readingStatus: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Lukutilan päivitys epäonnistui.",
    });
  }
};

const getReadingStatuses = async (req, res) => {
  try {
    const result = await pool.query(
      `
        SELECT
          rs.book_id,
          rs.status,
          rs.start_date,
          rs.end_date,

          CASE
            WHEN rs.start_date IS NOT NULL
            AND rs.end_date IS NOT NULL
            THEN rs.end_date - rs.start_date
            ELSE NULL
          END AS reading_days,

          b.title,
          b.author,
          b.genre,
          b.language
        FROM reading_status rs
        JOIN books b
          ON rs.book_id = b.id
        WHERE rs.user_id = $1
        `,
      [req.user.id],
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Virhe palvelimella",
    });
  }
};

const deleteReadingStatus = async (req, res) => {
  try {
    const { bookId } = req.params;

    const result = await pool.query(
      `
        DELETE FROM reading_status
        WHERE user_id = $1
        AND book_id = $2
        RETURNING *
        `,
      [req.user.id, bookId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Lukutilaa ei löytynyt.",
      });
    }

    res.json({
      message: "Lukutila poistettu.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Poisto epäonnistui.",
    });
  }
};

const getReadingStatusByBookId = async (req, res) => {
  try {
    const { bookId } = req.params;

    const result = await pool.query(
      `
          SELECT
            *,
            CASE
              WHEN start_date IS NOT NULL
              AND end_date IS NOT NULL
              THEN end_date - start_date
              ELSE NULL
            END AS reading_days
          FROM reading_status
          WHERE
            user_id = $1
            AND book_id = $2
          `,
      [req.user.id, bookId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Lukutilaa ei löytynyt.",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Virhe palvelimella",
    });
  }
};

module.exports = {
  createReadingStatus,
  updateReadingStatus,
  getReadingStatuses,
  deleteReadingStatus,
  getReadingStatusByBookId,
};
