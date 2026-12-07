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
}
    if (rating < 1 || rating > 5) {
  return res.status(400).json({
    error: "Arvosanan tulee olla välillä 1-5"
  });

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
// Hakee kaikki tietyn kirjan arvostelut
const getReviewsByBook = async (req, res) => {
  try {

    // Haetaan kirjan id URL-osoitteesta
    const bookId = req.params.bookId;

    const result = await pool.query(
      `
      SELECT *
      FROM reviews
      WHERE book_id = $1
      ORDER BY created_at DESC
      `,
      [bookId]
    );

    return res.status(200).json(result.rows);

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      error: "Kirjan arvostelujen haku epäonnistui"
    });

  }
};


const updateReview = async (req, res) => {
  try {

  const { rating, reviewText } = req.body;


const userId = req.user.id;
const reviewId = req.params.id;

const reviewResult = await pool.query(
  `
  SELECT *
  FROM reviews
  WHERE id = $1
  `,
  [reviewId]
);
if (!rating) {
  return res.status(400).json({
    error: "Arvosana on pakollinen"
  });
}

if (rating < 1 || rating > 5) {
  return res.status(400).json({
    error: "Arvosanan tulee olla välillä 1-5"
  });
}

if (!reviewResult.rows[0]) {
  return res.status(404).json({
    error: "Arvostelua ei löytynyt"
  });
}

if (reviewResult.rows[0].user_id !== userId) {
  return res.status(403).json({
    error: "Et voi muokata toisen käyttäjän arvostelua"
  });
}

const updatedReview = await pool.query(
  `
  UPDATE reviews
  SET rating = $1,
      review_text = $2,
      updated_at = CURRENT_TIMESTAMP
  WHERE id = $3
  RETURNING *
  `,
  [rating, reviewText, reviewId]
);

return res.status(200).json({
  message: "Review updated",
  review: updatedReview.rows[0]
});

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Review update failed"
    });
  }
};

const deleteReview = async (req, res) => {
  try {

    const userId = req.user.id;
    const reviewId = req.params.id;

    const reviewResult = await pool.query(
      `
      SELECT *
      FROM reviews
      WHERE id = $1
      `,
      [reviewId]
    );

    if (!reviewResult.rows[0]) {
      return res.status(404).json({
        error: "Arvostelua ei löytynyt"
      });
    }

    if (
      reviewResult.rows[0].user_id !== userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        error: "Sinulla ei ole oikeutta poistaa tätä arvostelua"
      });
    }

await pool.query(
  `
  DELETE FROM reviews
  WHERE id = $1
  `,
  [reviewId]
);

return res.status(200).json({
  message: "Arvostelu poistettu onnistuneesti"
});

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Review delete failed"
    });
  }
};

module.exports = {
  createReview,
  getReviews,
  getReviewsByBook,
  updateReview,
  deleteReview
};