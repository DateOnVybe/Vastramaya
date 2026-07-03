const asyncHandler = require("express-async-handler");
const supabase = require("../config/supabase");
const { success, failure } = require("../utils/apiResponse");

// @route   GET /api/coupons
const getCoupons = asyncHandler(async (req, res) => {
  const { data, error } = await supabase.from("coupons").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return success(res, 200, "Coupons fetched", data);
});

// @route   POST /api/coupons/validate
const validateCoupon = asyncHandler(async (req, res) => {
  const { code, subtotal } = req.body;

  const { data: coupon } = await supabase
    .from("coupons")
    .select("*")
    .eq("code", code)
    .eq("active", true)
    .maybeSingle();

  if (!coupon) return failure(res, 404, "Invalid or expired coupon");
  if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) {
    return failure(res, 400, "Coupon has expired");
  }
  if (subtotal < (coupon.min_order_value || 0)) {
    return failure(res, 400, `Minimum order value is ₹${coupon.min_order_value}`);
  }

  const discount =
    coupon.discount_type === "percentage" ? (subtotal * coupon.discount_value) / 100 : coupon.discount_value;

  return success(res, 200, "Coupon applied", { coupon, discount });
});

// @route   POST /api/coupons (admin)
const createCoupon = asyncHandler(async (req, res) => {
  const { data, error } = await supabase.from("coupons").insert([req.body]).select().single();
  if (error) throw error;
  return success(res, 201, "Coupon created", data);
});

// @route   PUT /api/coupons/:id (admin)
const updateCoupon = asyncHandler(async (req, res) => {
  const { data, error } = await supabase
    .from("coupons")
    .update(req.body)
    .eq("id", req.params.id)
    .select()
    .single();
  if (error) throw error;
  return success(res, 200, "Coupon updated", data);
});

// @route   DELETE /api/coupons/:id (admin)
const deleteCoupon = asyncHandler(async (req, res) => {
  const { error } = await supabase.from("coupons").delete().eq("id", req.params.id);
  if (error) throw error;
  return success(res, 200, "Coupon deleted");
});

module.exports = { getCoupons, validateCoupon, createCoupon, updateCoupon, deleteCoupon };
