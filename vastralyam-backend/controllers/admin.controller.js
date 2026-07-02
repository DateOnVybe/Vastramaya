const asyncHandler = require("express-async-handler");
const supabase = require("../config/supabase");
const { success } = require("../utils/apiResponse");

const getDashboardAnalytics = asyncHandler(async (req, res) => {
  const [
    { count: totalOrders },
    { count: totalProducts },
    { count: totalCustomers },
    { data: paidOrders },
    { data: recentOrders },
    { data: topProducts },
  ] = await Promise.all([
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("users").select("*", { count: "exact", head: true }).eq("role", "customer"),
    supabase.from("orders").select("total_amount").eq("payment_status", "paid"),
    supabase.from("orders").select("id, order_number, total_amount, order_status, created_at, users(name, email)").order("created_at", { ascending: false }).limit(10),
    supabase.from("products").select("id, name, rating_avg, rating_count, stock_qty").order("rating_count", { ascending: false }).limit(5),
  ]);

  const totalRevenue = (paidOrders || []).reduce((sum, o) => sum + Number(o.total_amount), 0);

  return success(res, 200, "Dashboard analytics fetched", {
    totalOrders: totalOrders || 0,
    totalProducts: totalProducts || 0,
    totalCustomers: totalCustomers || 0,
    totalRevenue,
    recentOrders,
    topProducts,
  });
});

const getOrdersSummary = asyncHandler(async (req, res) => {
  const statuses = ["placed", "confirmed", "shipped", "delivered", "cancelled"];
  const counts = await Promise.all(
    statuses.map(async (status) => {
      const { count } = await supabase.from("orders").select("*", { count: "exact", head: true }).eq("order_status", status);
      return { status, count: count || 0 };
    })
  );
  return success(res, 200, "Orders summary fetched", counts);
});

const getLowStockProducts = asyncHandler(async (req, res) => {
  const threshold = Number(req.query.threshold) || 5;
  const { data, error } = await supabase
    .from("products")
    .select("id, name, sku, stock_qty, in_stock, category_id")
    .lte("stock_qty", threshold)
    .order("stock_qty", { ascending: true });
  if (error) throw error;
  return success(res, 200, "Low stock products fetched", data);
});

const updateStock = asyncHandler(async (req, res) => {
  const { stock_qty } = req.body;
  const { data, error } = await supabase
    .from("products")
    .update({ stock_qty, in_stock: stock_qty > 0 })
    .eq("id", req.params.productId)
    .select()
    .single();
  if (error) throw error;
  return success(res, 200, "Stock updated", data);
});

const getCustomers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const from = (page - 1) * limit;
  const to = from + Number(limit) - 1;
  const { data, error, count } = await supabase
    .from("users")
    .select("id, name, email, phone, is_verified, created_at", { count: "exact" })
    .eq("role", "customer")
    .range(from, to)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return success(res, 200, "Customers fetched", data, { total: count });
});

module.exports = { getDashboardAnalytics, getOrdersSummary, getLowStockProducts, updateStock, getCustomers };