const asyncHandler = require("express-async-handler");
const supabase = require("../config/supabase");
const { success, failure } = require("../utils/apiResponse");

// Helper: get or create the user's cart row
const getOrCreateCart = async (userId) => {
  let { data: cart } = await supabase.from("cart").select("id").eq("user_id", userId).maybeSingle();
  if (!cart) {
    const { data: newCart, error } = await supabase
      .from("cart")
      .insert([{ user_id: userId }])
      .select("id")
      .single();
    if (error) throw error;
    cart = newCart;
  }
  return cart;
};

// @route   GET /api/cart
const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user.id);

  const { data: items, error } = await supabase
    .from("cart_items")
    .select("id, quantity, products(id, name, slug, price, discount_price, images, in_stock)")
    .eq("cart_id", cart.id);

  if (error) throw error;

  const subtotal = items.reduce((sum, item) => {
    const price = item.products.discount_price || item.products.price;
    return sum + price * item.quantity;
  }, 0);

  return success(res, 200, "Cart fetched", { cartId: cart.id, items, subtotal });
});

// @route   POST /api/cart
const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const cart = await getOrCreateCart(req.user.id);

  const { data: existing } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("cart_id", cart.id)
    .eq("product_id", productId)
    .maybeSingle();

  if (existing) {
    const { data, error } = await supabase
      .from("cart_items")
      .update({ quantity: existing.quantity + Number(quantity) })
      .eq("id", existing.id)
      .select()
      .single();
    if (error) throw error;
    return success(res, 200, "Cart updated", data);
  }

  const { data, error } = await supabase
    .from("cart_items")
    .insert([{ cart_id: cart.id, product_id: productId, quantity }])
    .select()
    .single();

  if (error) throw error;
  return success(res, 201, "Item added to cart", data);
});

// @route   PUT /api/cart/:itemId
const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;

  if (quantity <= 0) {
    const { error } = await supabase.from("cart_items").delete().eq("id", req.params.itemId);
    if (error) throw error;
    return success(res, 200, "Item removed from cart");
  }

  const { data, error } = await supabase
    .from("cart_items")
    .update({ quantity })
    .eq("id", req.params.itemId)
    .select()
    .single();

  if (error) throw error;
  return success(res, 200, "Cart item updated", data);
});

// @route   DELETE /api/cart/:itemId
const removeCartItem = asyncHandler(async (req, res) => {
  const { error } = await supabase.from("cart_items").delete().eq("id", req.params.itemId);
  if (error) throw error;
  return success(res, 200, "Item removed from cart");
});

// @route   DELETE /api/cart
const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user.id);
  const { error } = await supabase.from("cart_items").delete().eq("cart_id", cart.id);
  if (error) throw error;
  return success(res, 200, "Cart cleared");
});

module.exports = { getCart, addToCart, updateCartItem, removeCartItem, clearCart };
