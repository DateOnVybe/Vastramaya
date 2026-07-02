const express = require("express");
const router = express.Router();
const { register, login, getMe, changePassword } = require("../controllers/auth.controller");
const { protect } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const { authLimiter } = require("../middlewares/rateLimiter.middleware");

router.post("/register", authLimiter, validate(["name", "email", "password"]), register);
router.post("/login", authLimiter, validate(["email", "password"]), login);
router.get("/me", protect, getMe);
router.put("/change-password", protect, validate(["currentPassword", "newPassword"]), changePassword);

module.exports = router;
