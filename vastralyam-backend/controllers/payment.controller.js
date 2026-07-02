const asyncHandler = require("express-async-handler");
const supabase = require("../config/supabase");
const { success, failure } = require("../utils/apiResponse");

// @desc    Record a payment attempt for an order
// @route   POST /api/payments/:orderId
// @access  Private
const createPayment = asyncHandler(async (req, res) => {
  const { orderId } = req.params;
  const { method, amount, gatewayPaymentId, status = "pending" } = req.body;

  const { data: order } = await supabase
    .from("orders")
    .select("id, user_id, total_amount")
    .eq("id", orderId)
    .single();

  if (!order) return failure(res, 404, "Order not found");
  if (order.user_id !== req.user.id) return failure(res, 403, "Not authorized");

  const { data, error } = await supabase
    .from("payments")
    .insert([
      {
        order_id: orderId,
        method,
        amount: amount || order.total_amount,
        gateway_payment_id: gatewayPaymentId,
        status,
        paid_at: status === "success" ? new Date().toISOString() : null,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return success(res, 201, "Payment recorded", data);
});

// @desc    Webhook / callback to confirm payment (e.g. from Razorpay/Stripe)
// @route   POST /api/payments/:orderId/confirm
// @access  Public (secured via gateway signature in production)
const confirmPayment = asyncHandler(async (req, res) => {
  const { orderId } = req.params;
  const { gatewayPaymentId, status } = req.body; // status: success | failed

  const { data: payment, error } = await supabase
    .from("payments")
    .update({
      status,
      gateway_payment_id: gatewayPaymentId,
      paid_at: status === "success" ? new Date().toISOString() : null,
    })
    .eq("order_id", orderId)
    .select()
    .single();

  if (error) throw error;

  await supabase
    .from("orders")
    .update({
      payment_status: status === "success" ? "paid" : "failed",
      order_status: status === "success" ? "confirmed" : "placed",
    })
    .eq("id", orderId);

  return success(res, 200, "Payment status updated", payment);
});

// @desc    Get payment history for an order
// @route   GET /api/payments/:orderId
const getPaymentsForOrder = asyncHandler(async (req, res) => {
  const { data, error } = await supabase
    .from("payments")
    .select("*")
    .eq("order_id", req.params.orderId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return success(res, 200, "Payments fetched", data);
});

module.exports = { createPayment, confirmPayment, getPaymentsForOrder };
