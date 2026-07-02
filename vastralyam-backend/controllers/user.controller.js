const asyncHandler = require("express-async-handler");
const supabase = require("../config/supabase");
const { success, failure } = require("../utils/apiResponse");

// @desc    Update own profile
// @route   PUT /api/users/me
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone } = req.body;

  const { data, error } = await supabase
    .from("users")
    .update({ name, phone })
    .eq("id", req.user.id)
    .select("id, name, email, phone, role")
    .single();

  if (error) throw error;
  return success(res, 200, "Profile updated", { user: data });
});

// @desc    Get dashboard summary (orders count, wishlist count, addresses count)
// @route   GET /api/users/dashboard
// @access  Private
const getDashboard = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const [{ count: totalOrders }, { count: wishlistItems }, { count: savedAddresses }, { data: recentOrders }] =
    await Promise.all([
      supabase.from("orders").select("*", { count: "exact", head: true }).eq("user_id", userId),
      supabase.from("wishlist").select("*", { count: "exact", head: true }).eq("user_id", userId),
      supabase.from("addresses").select("*", { count: "exact", head: true }).eq("user_id", userId),
      supabase
        .from("orders")
        .select("id, order_number, total_amount, order_status, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

  return success(res, 200, "Dashboard data fetched", {
    totalOrders: totalOrders || 0,
    wishlistItems: wishlistItems || 0,
    savedAddresses: savedAddresses || 0,
    recentOrders,
  });
});

// @desc    Get all users (admin)
// @route   GET /api/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const from = (page - 1) * limit;
  const to = from + Number(limit) - 1;

  const { data, error, count } = await supabase
    .from("users")
    .select("id, name, email, phone, role, is_verified, created_at", { count: "exact" })
    .range(from, to)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return success(res, 200, "Users fetched", data, { total: count });
});

// @desc    Delete a user (admin)
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const { error } = await supabase.from("users").delete().eq("id", req.params.id);
  if (error) throw error;
  return success(res, 200, "User deleted");
});

module.exports = { updateProfile, getDashboard, getAllUsers, deleteUser };
