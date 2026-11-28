const authenticateToken = require("../middleware/authenticateToken");
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  changePassword,
  deleteAccount
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);

router.put(
  "/change-password",
  authenticateToken,
  changePassword
);

router.delete(
  "/delete-account",
  authenticateToken,
  deleteAccount
);

module.exports = router;