const express = require("express");
const router = express.Router();
const { updateProfile, getDashboard, getAllUsers, deleteUser } = require("../controllers/user.controller");
const { protect, authorize } = require("../middlewares/auth.middleware");

router.put("/me", protect, updateProfile);
router.get("/dashboard", protect, getDashboard);

// Admin
router.get("/", protect, authorize("admin"), getAllUsers);
router.delete("/:id", protect, authorize("admin"), deleteUser);

module.exports = router;
