const asyncHandler = require("express-async-handler");
const { v4: uuidv4 } = require("uuid");
const supabase = require("../config/supabase");
const { success, failure } = require("../utils/apiResponse");

const generateOrderNumber = () => `VSTR${Date.now().toString().slice(-8)}`;

// @desc    Place an order from the current cart
// @route   POST /api/orders
// @access  Private
const placeOrder = asyncHandler(async (req, res) => {
  const { addressId, paymentMethod, couponCode } = req.body;
  const userId = req.user.id;

  // 1. Get cart + items
  const { data: cart } = await supabase.from("cart").select("id").eq("user_id", userId).single();
  if (!cart) return failure(res, 400, "Cart is empty");

  const { data: items, error: itemsError } = await supabase
    .from("cart_items")
    .select("quantity, products(id, name, price, discount_price, in_stock, stock_qty)")
    .eq("cart_id", cart.id);

  if (itemsError) throw itemsError;
  if (!items || items.length === 0) return failure(res, 400, "Cart is empty");

  // 2. Validate stock
  for (const item of items) {
    if (!item.products.in_stock || item.products.stock_qty < item.quantity) {
      return failure(res, 400, `${item.products.name} is out of stock`);
    }
  }

  // 3. Compute totals
  const subtotal = items.reduce((sum, item) => {
    const price = item.products.discount_price || item.products.price;
    return sum + price * item.quantity;
  }, 0);

  let discount = 0;
  if (couponCode) {
    const { data: coupon } = await supabase
      .from("coupons")
      .select("*")
      .eq("code", couponCode)
      .eq("active", true)
      .maybeSingle();

    if (coupon && subtotal >= (coupon.min_order_value || 0)) {
      discount =
        coupon.discount_type === "percentage"
          ? (subtotal * coupon.discount_value) / 100
          : coupon.discount_value;
    }
  }

  const shipping_charge = subtotal > 1999 ? 0 : 99;
  const total_amount = Math.max(subtotal - discount + shipping_charge, 0);

  // 4. Create order
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert([
      {
        order_number: generateOrderNumber(),
        user_id: userId,
        address_id: addressId,
        subtotal,
        discount,
        shipping_charge,
        total_amount,
        payment_method: paymentMethod,
        payment_status: paymentMethod === "COD" ? "pending" : "pending",
        order_status: "placed",
        coupon_code: couponCode || null,
      },
    ])
    .select()
    .single();

  if (orderError) throw orderError;

  // 5. Create order_items (snapshot product data)
  const orderItemsPayload = items.map((item) => ({
    order_id: order.id,
    product_id: item.products.id,
    product_name: item.products.name,
    price: item.products.discount_price || item.products.price,
    quantity: item.quantity,
  }));

  const { error: orderItemsError } = await supabase.from("order_items").insert(orderItemsPayload);
  if (orderItemsError) throw orderItemsError;

  // 6. Decrement stock
  for (const item of items) {
    await supabase
      .from("products")
      .update({ stock_qty: item.products.stock_qty - item.quantity })
      .eq("id", item.products.id);
  }

  // 7. Clear cart
  await supabase.from("cart_items").delete().eq("cart_id", cart.id);

  return success(res, 201, "Order placed successfully", order);
});

// @desc    Get logged-in user's orders
// @route   GET /api/orders
const getMyOrders = asyncHandler(async (req, res) => {
  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("user_id", req.user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return success(res, 200, "Orders fetched", data);
});

// @desc    Get single order detail
// @route   GET /api/orders/:id
const getOrderById = asyncHandler(async (req, res) => {
  const { data: order, error } = await supabase
    .from("orders")
    .select("*, order_items(*), addresses(*)")
    .eq("id", req.params.id)
    .single();

  if (error || !order) return failure(res, 404, "Order not found");

  if (order.user_id !== req.user.id && req.user.role !== "admin") {
    return failure(res, 403, "Not authorized to view this order");
  }

  return success(res, 200, "Order fetched", order);
});

// @desc    Cancel an order (customer)
// @route   PUT /api/orders/:id/cancel
const cancelOrder = asyncHandler(async (req, res) => {
  const { data: order } = await supabase
    .from("orders")
    .select("id, user_id, order_status")
    .eq("id", req.params.id)
    .single();

  if (!order) return failure(res, 404, "Order not found");
  if (order.user_id !== req.user.id) return failure(res, 403, "Not authorized");
  if (["shipped", "delivered"].includes(order.order_status)) {
    return failure(res, 400, "Order can no longer be cancelled");
  }

  const { data, error } = await supabase
    .from("orders")
    .update({ order_status: "cancelled" })
    .eq("id", req.params.id)
    .select()
    .single();

  if (error) throw error;
  return success(res, 200, "Order cancelled", data);
});

// @desc    Get all orders (admin)
// @route   GET /api/orders/admin/all
const getAllOrders = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const from = (page - 1) * limit;
  const to = from + Number(limit) - 1;

  let query = supabase
    .from("orders")
    .select("*, users(name, email)", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (status) query = query.eq("order_status", status);

  const { data, error, count } = await query;
  if (error) throw error;

  return success(res, 200, "Orders fetched", data, { total: count });
});

// @desc    Update order status (admin)
// @route   PUT /api/orders/:id/status
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { order_status } = req.body;

  const { data, error } = await supabase
    .from("orders")
    .update({ order_status })
    .eq("id", req.params.id)
    .select()
    .single();

  if (error) throw error;
  return success(res, 200, "Order status updated", data);
});

module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
};
