const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const authenticateToken = require("./middleware/authenticateToken");
const reviewRoutes = require("./routes/reviewRoutes");
const commentRoutes = require("./routes/commentRoutes");
const readingRoutes = require("./routes/readingRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API-reitit
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/reading", readingRoutes);


// Testireitti
app.get("/", (req, res) => {
  res.send("BookHub backend toimii!");
});

// Testataan PostgreSQL-yhteys API-reitin kautta
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      message: "PostgreSQL-yhteys toimii!",
      databaseTime: result.rows[0].now,
    });
  } catch (error) {
    console.error("Tietokantatesti epäonnistui:", error.message);
    res.status(500).json({
      message: "Tietokantayhteys epäonnistui.",
    });
  }
});

// Käynnistetään palvelin
app.listen(PORT, () => {
  console.log(`BookHub backend käynnissä portissa ${PORT}`);
});
