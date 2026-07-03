const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const supabase = require("../config/supabase");
const { generateToken } = require("../utils/jwt");
const { success, failure } = require("../utils/apiResponse");

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;

  const { data: existing } = await supabase
    .from("users")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (existing) {
    return failure(res, 409, "An account with this email already exists");
  }

  const password_hash = await bcrypt.hash(password, 10);

  const { data: user, error } = await supabase
    .from("users")
    .insert([{ name, email, password_hash, phone }])
    .select("id, name, email, phone, role, created_at")
    .single();

  if (error) throw error;

  // Create an empty cart for the new user
  await supabase.from("cart").insert([{ user_id: user.id }]);

  const token = generateToken({ id: user.id, role: user.role });

  return success(res, 201, "Account created successfully", { user, token });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const { data: user, error } = await supabase
    .from("users")
    .select("id, name, email, password_hash, phone, role")
    .eq("email", email)
    .single();

  if (error || !user) {
    return failure(res, 401, "Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) {
    return failure(res, 401, "Invalid email or password");
  }

  const token = generateToken({ id: user.id, role: user.role });
  delete user.password_hash;

  return success(res, 200, "Login successful", { user, token });
});

// @desc    Get logged-in user's profile
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  return success(res, 200, "Profile fetched", { user: req.user });
});

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const { data: user, error } = await supabase
    .from("users")
    .select("password_hash")
    .eq("id", req.user.id)
    .single();

  if (error || !user) return failure(res, 404, "User not found");

  const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
  if (!isMatch) return failure(res, 401, "Current password is incorrect");

  const password_hash = await bcrypt.hash(newPassword, 10);
  const { error: updateError } = await supabase
    .from("users")
    .update({ password_hash })
    .eq("id", req.user.id);

  if (updateError) throw updateError;

  return success(res, 200, "Password updated successfully");
});

module.exports = { register, login, getMe, changePassword };
