import express from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import {
  forgotPassword,
  getUser,
  login,
  logout,
  register,
  resetPassword,
  updatePassword,
  updateProfile,
} from "../controllers/authController.js";
import { isAuthenticated } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", isAuthenticated, getUser);
router.get("/logout", isAuthenticated, logout);
router.post("/password/forgot", forgotPassword);
router.put("/password/reset/:token", resetPassword);
router.put("/password/update", isAuthenticated, updatePassword);
router.put("/profile/update", isAuthenticated, updateProfile);

router.get("/google", (req, res, next) => {
  // stash the frontend path to return to, in the OAuth `state` param
  const state = req.query.redirect || "/";
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
    state,
  })(req, res, next);
});

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login?error=oauth_failed`,
  }),
  (req, res) => {
    console.log("✅ Google callback reached");
    console.log("User:", req.user);

    const token = jwt.sign(
      { id: req.user.id, role: req.user.role },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "7d" }
    );

    console.log("Generated Token:", token);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    console.log("Cookie Set");

    res.redirect(process.env.FRONTEND_URL);
  }
);

export default router;