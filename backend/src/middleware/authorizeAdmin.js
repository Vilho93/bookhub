// Admin- oikeuksien tarkistus
const authorizeAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      error: "Tämä toiminto vaatii admin-oikeudet",
    });
  }

  next();
};

module.exports = authorizeAdmin;

