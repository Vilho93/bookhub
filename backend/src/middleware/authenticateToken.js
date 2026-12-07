const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      error: "Token puuttuu",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded =
  jwt.verify(
    token,
    process.env.JWT_SECRET
  );

req.user = decoded;

    jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      error: "Virheellinen token",
    });
  }
};

module.exports = authenticateToken;
