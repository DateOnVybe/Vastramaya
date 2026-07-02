const asyncHandler = require("express-async-handler");
const supabase = require("../config/supabase");
const { success, failure } = require("../utils/apiResponse");

// @route   GET /api/wishlist
const getWishlist = asyncHandler(async (req, res) => {
  const { data, error } = await supabase
    .from("wishlist")
    .select("id, created_at, products(id, name, slug, price, discount_price, images, in_stock)")
    .eq("user_id", req.user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return success(res, 200, "Wishlist fetched", data);
});

// @route   POST /api/wishlist
const addToWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;

  const { data, error } = await supabase
    .from("wishlist")
    .upsert([{ user_id: req.user.id, product_id: productId }], { onConflict: "user_id,product_id" })
    .select()
    .single();

  if (error) throw error;
  return success(res, 201, "Added to wishlist", data);
});

// @route   DELETE /api/wishlist/:productId
const removeFromWishlist = asyncHandler(async (req, res) => {
  const { error } = await supabase
    .from("wishlist")
    .delete()
    .eq("user_id", req.user.id)
    .eq("product_id", req.params.productId);

  if (error) throw error;
  return success(res, 200, "Removed from wishlist");
});

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
