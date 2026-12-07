const pool = require("../config/db");

const createComment = async (req, res) => {
  try {
    const { reviewId, commentText } = req.body;

    const userId = req.user.id;

    if (!reviewId || !commentText) {
      return res.status(400).json({
        error: "Kaikki pakolliset kentät on täytettävä"
      });
    }

    const result = await pool.query(
      `
      INSERT INTO comments
      (user_id, review_id, comment_text)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [userId, reviewId, commentText]
    );

    return res.status(201).json({
      message: "Kommentti lisätty",
      comment: result.rows[0]
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Kommentin lisäys epäonnistui"
    });
  }
};

const getCommentsByReview = async (req, res) => {
  try {
    const reviewId = req.params.reviewId;

    const result = await pool.query(
      `
      SELECT *
      FROM comments
      WHERE review_id = $1
      ORDER BY created_at DESC
      `,
      [reviewId]
    );

    return res.status(200).json(result.rows);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Kommenttien haku epäonnistui"
    });
  }
};
// PR-07: hakee kirjautuneen käyttäjän omat kommentit
const getMyComments = async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM comments
      WHERE user_id = $1
      ORDER BY created_at DESC
      `,
      [req.user.id]
    );

    return res.status(200).json(result.rows);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Kommenttien haku epäonnistui"
    });
  }
};



const updateComment = async (req, res) => {
  try {
    const commentId = req.params.id;
    const { commentText } = req.body;

    const commentResult = await pool.query(
      `
      SELECT *
      FROM comments
      WHERE id = $1
      `,
      [commentId]
    );

    if (!commentResult.rows[0]) {
      return res.status(404).json({
        error: "Kommenttia ei löytynyt"
      });
    }

    const comment = commentResult.rows[0];

    if (
      comment.user_id !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        error: "Sinulla ei ole oikeutta muokata tätä kommenttia"
      });
    }

    const updatedComment = await pool.query(
      `
      UPDATE comments
      SET comment_text = $1
      WHERE id = $2
      RETURNING *
      `,
      [commentText, commentId]
    );

    return res.status(200).json({
      message: "Kommentti päivitetty",
      comment: updatedComment.rows[0]
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Kommentin päivitys epäonnistui"
    });
  }
};

const deleteComment = async (req, res) => {
  try {
    const commentId = req.params.id;

    const commentResult = await pool.query(
      `
      SELECT *
      FROM comments
      WHERE id = $1
      `,
      [commentId]
    );

    if (!commentResult.rows[0]) {
      return res.status(404).json({
        error: "Kommenttia ei löytynyt"
      });
    }

    const comment = commentResult.rows[0];

    if (
      comment.user_id !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        error: "Sinulla ei ole oikeutta poistaa tätä kommenttia"
      });
    }

    await pool.query(
      `
      DELETE FROM comments
      WHERE id = $1
      `,
      [commentId]
    );

    return res.status(200).json({
      message: "Kommentti poistettu onnistuneesti"
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Kommentin poisto epäonnistui"
    });
  }
};

module.exports = {
  createComment,
  getCommentsByReview,
  getMyComments,
  updateComment,
  deleteComment
};