const asyncHandler = require("express-async-handler");
const supabase = require("../config/supabase");
const { success, failure } = require("../utils/apiResponse");

const slugify = (text) =>
  text.toString().toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

// @desc    Get all products with filters (category, price range, color, search, sort, pagination)
// @route   GET /api/products
const getProducts = asyncHandler(async (req, res) => {
  const {
    category,
    minPrice,
    maxPrice,
    color,
    fabric,
    search,
    sortBy = "created_at",
    order = "desc",
    page = 1,
    limit = 12,
  } = req.query;

  let query = supabase.from("products").select("*, categories(name, slug)", { count: "exact" });

  if (category) query = query.eq("category_id", category);
  if (color) query = query.eq("color", color);
  if (fabric) query = query.eq("fabric", fabric);
  if (minPrice) query = query.gte("price", minPrice);
  if (maxPrice) query = query.lte("price", maxPrice);
  if (search) query = query.ilike("name", `%${search}%`);

  const from = (page - 1) * limit;
  const to = from + Number(limit) - 1;

  query = query.order(sortBy, { ascending: order === "asc" }).range(from, to);

  const { data, error, count } = await query;
  if (error) throw error;

  return success(res, 200, "Products fetched", data, {
    total: count,
    page: Number(page),
    totalPages: Math.ceil(count / limit),
  });
});

// @desc    Get single product by slug (with reviews)
// @route   GET /api/products/:slug
const getProductBySlug = asyncHandler(async (req, res) => {
  const { data: product, error } = await supabase
    .from("products")
    .select("*, categories(name, slug)")
    .eq("slug", req.params.slug)
    .single();

  if (error || !product) return failure(res, 404, "Product not found");

  const { data: reviews } = await supabase
    .from("reviews")
    .select("id, rating, comment, created_at, users(name)")
    .eq("product_id", product.id)
    .order("created_at", { ascending: false });

  return success(res, 200, "Product fetched", { ...product, reviews });
});

// @desc    Create product (admin)
// @route   POST /api/products
const createProduct = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = slugify(payload.name);

  const { data, error } = await supabase.from("products").insert([payload]).select().single();
  if (error) throw error;
  return success(res, 201, "Product created", data);
});

// @desc    Update product (admin)
// @route   PUT /api/products/:id
const updateProduct = asyncHandler(async (req, res) => {
  const updates = { ...req.body };
  if (updates.name) updates.slug = slugify(updates.name);

  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", req.params.id)
    .select()
    .single();

  if (error) throw error;
  return success(res, 200, "Product updated", data);
});

// @desc    Delete product (admin)
// @route   DELETE /api/products/:id
const deleteProduct = asyncHandler(async (req, res) => {
  const { error } = await supabase.from("products").delete().eq("id", req.params.id);
  if (error) throw error;
  return success(res, 200, "Product deleted");
});

// @desc    Add a review to a product
// @route   POST /api/products/:id/reviews
const addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const productId = req.params.id;

  const { data, error } = await supabase
    .from("reviews")
    .upsert(
      [{ product_id: productId, user_id: req.user.id, rating, comment }],
      { onConflict: "product_id,user_id" }
    )
    .select()
    .single();

  if (error) throw error;

  // Recalculate rating_avg / rating_count
  const { data: allReviews } = await supabase
    .from("reviews")
    .select("rating")
    .eq("product_id", productId);

  const rating_count = allReviews.length;
  const rating_avg = (allReviews.reduce((s, r) => s + r.rating, 0) / rating_count).toFixed(1);

  await supabase.from("products").update({ rating_avg, rating_count }).eq("id", productId);

  return success(res, 201, "Review submitted", data);
});

module.exports = {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
};
