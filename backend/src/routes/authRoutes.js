const express = require("express");
const bcrypt = require("bcrypt");
const pool = require("../config/db");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Tarkistetaan että kaikki kentät on annettu
    if (!username || !email || !password) {
      return res.status(400).json({
        error: "Kaikki kentät ovat pakollisia"
      });
    }

    // Tarkistetaan onko sähköposti jo käytössä
    const existingUser = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        error: "Sähköposti on jo käytössä"
      });
    }

    // Hashataan salasana
    const passwordHash = await bcrypt.hash(password, 10);

    // Tallennetaan käyttäjä tietokantaan
    const result = await pool.query(
      `INSERT INTO users
       (username, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, username, email, role`,
      [username, email, passwordHash]
    );

    // Lähetetään onnistunut vastaus
    res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error("Virhe käyttäjän rekisteröinnissä:", error);

    res.status(500).json({
      error: "Käyttäjän luonti epäonnistui"
    });
  }
});

module.exports = router;