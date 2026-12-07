const authenticateToken = require("../middleware/authenticateToken");
const express = require("express");
const router = express.Router();
const authorizeAdmin = require("../middleware/authorizeAdmin");

const {
  register,
  login,
  changePassword,
  deleteAccount,
  deleteUserByAdmin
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

router.delete(
  "/users/:userId",
  authenticateToken,
  authorizeAdmin,
  deleteUserByAdmin
);

module.exports = router;