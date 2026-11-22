const pool = require("../config/db");

const createReview = async (req, res) => {
  try {
const {
  bookId,
  rating,
  reviewText
} = req.body;

const userId = req.user.id;

    if (!userId || !bookId || !rating) {
  return res.status(400).json({
    error: "Kaikki pakolliset kentät on täytettävä"
  });
  if (rating < 1 || rating > 5) {
  return res.status(400).json({
    error: "Arvosanan tulee olla välillä 1-5"
  });
}

}

    const result = await pool.query(
      `
      INSERT INTO reviews
      (user_id, book_id, rating, review_text)
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [userId, bookId, rating, reviewText]
    );

    return res.status(201).json({
      message: "Review created",
      review: result.rows[0]
    });

  } catch (error) {
    console.error(error);


  if (error.code === "23505") {
    return res.status(400).json({
      error: "Olet jo arvostellut tämän kirjan"
    });
  }

    return res.status(500).json({
      error: "Review creation failed"
    });
  }
};

const getReviews = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `
      SELECT *
      FROM reviews
      WHERE user_id = $1
      ORDER BY created_at DESC
      `,
      [userId]
    );

    return res.status(200).json(result.rows);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Reviews fetching failed"
    });
  }
};

module.exports = {
  createReview,
  getReviews
};