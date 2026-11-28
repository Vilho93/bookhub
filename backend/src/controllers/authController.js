const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        error: "Kaikki kentät ovat pakollisia",
      });
    }

    const existingUser = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email],
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        error: "Sähköposti on jo käytössä",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users
       (username, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, username, email, role`,
      [username, email, passwordHash],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Virhe käyttäjän rekisteröinnissä:", error);

    res.status(500).json({
      error: "Käyttäjän luonti epäonnistui",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Sähköposti ja salasana ovat pakollisia",
      });
    }

    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );

    if (userResult.rows.length === 0) {
      return res.status(401).json({
        error: "Virheellinen sähköposti tai salasana",
      });
    }

    const user = userResult.rows[0];

    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({
        error: "Virheellinen sähköposti tai salasana",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "24h",
      },
    );

    res.status(200).json({
      message: "Kirjautuminen onnistui",

      token,

      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Virhe kirjautumisessa:", error);

    res.status(500).json({
      error: "Kirjautuminen epäonnistui",
    });
  }
};

// salasanan vaihto -funktio
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        error: "Nykyinen ja uusi salasana ovat pakollisia",
      });
    }

    const userResult = await pool.query(
      "SELECT password_hash FROM users WHERE id = $1",
      [req.user.id],
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        error: "Käyttäjää ei löytynyt",
      });
    }

    const user = userResult.rows[0];

    const passwordMatch = await bcrypt.compare(
      currentPassword,
      user.password_hash,
    );

    if (!passwordMatch) {
      return res.status(401).json({
        error: "Nykyinen salasana on virheellinen",
      });
    }

    const newPasswordHash = await bcrypt.hash(newPassword, 10);

    await pool.query(
      "UPDATE users SET password_hash = $1 WHERE id = $2",
      [newPasswordHash, req.user.id],
    );

    return res.status(200).json({
      message: "Salasana vaihdettiin onnistuneesti",
    });
  } catch (error) {
    console.error("Virhe salasanan vaihtamisessa:", error);

    return res.status(500).json({
      error: "Salasanan vaihtaminen epäonnistui",
    });
  }
};

// tilin poisto -funktio
const deleteAccount = async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        error: "Salasana on pakollinen",
      });
    }

    const userResult = await pool.query(
      "SELECT password_hash FROM users WHERE id = $1",
      [req.user.id],
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        error: "Käyttäjää ei löytynyt",
      });
    }

    const user = userResult.rows[0];

    const passwordMatch = await bcrypt.compare(
      password,
      user.password_hash,
    );

    if (!passwordMatch) {
      return res.status(401).json({
        error: "Virheellinen salasana",
      });
    }

    await pool.query(
      "DELETE FROM users WHERE id = $1",
      [req.user.id],
    );

    return res.status(200).json({
      message: "Käyttäjätili poistettiin onnistuneesti",
    });
  } catch (error) {
    console.error("Virhe käyttäjätilin poistamisessa:", error);

    return res.status(500).json({
      error: "Käyttäjätilin poistaminen epäonnistui",
    });
  }
};

// tilinpoisto -funktio Adminille
const deleteUserByAdmin = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        error: "Käyttäjän ID puuttuu",
      });
    }

    const result = await pool.query(
      "DELETE FROM users WHERE id = $1 RETURNING id",
      [userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Käyttäjää ei löytynyt",
      });
    }

    return res.status(200).json({
      message: "Käyttäjätili poistettiin onnistuneesti",
    });
  } catch (error) {
    console.error("Admin käyttäjän poistovirhe:", error.message);
    console.error(error);
    

    return res.status(500).json({
      error: "Käyttäjätilin poistaminen epäonnistui",
    });
  }
};


module.exports = {
  register,
  login,
  changePassword,
  deleteAccount,
  deleteUserByAdmin,
};
