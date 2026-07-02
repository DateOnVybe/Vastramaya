const asyncHandler = require("express-async-handler");
const supabase = require("../config/supabase");
const { success, failure } = require("../utils/apiResponse");

const slugify = (text) =>
  text.toString().toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

// @route   GET /api/categories
const getCategories = asyncHandler(async (req, res) => {
  const { data, error } = await supabase.from("categories").select("*").order("name");
  if (error) throw error;
  return success(res, 200, "Categories fetched", data);
});

// @route   GET /api/categories/:slug
const getCategoryBySlug = asyncHandler(async (req, res) => {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", req.params.slug)
    .single();

  if (error || !data) return failure(res, 404, "Category not found");
  return success(res, 200, "Category fetched", data);
});

// @route   POST /api/categories (admin)
const createCategory = asyncHandler(async (req, res) => {
  const { name, image } = req.body;
  const slug = slugify(name);

  const { data, error } = await supabase
    .from("categories")
    .insert([{ name, slug, image }])
    .select()
    .single();

  if (error) throw error;
  return success(res, 201, "Category created", data);
});

// @route   PUT /api/categories/:id (admin)
const updateCategory = asyncHandler(async (req, res) => {
  const updates = { ...req.body };
  if (updates.name) updates.slug = slugify(updates.name);

  const { data, error } = await supabase
    .from("categories")
    .update(updates)
    .eq("id", req.params.id)
    .select()
    .single();

  if (error) throw error;
  return success(res, 200, "Category updated", data);
});

// @route   DELETE /api/categories/:id (admin)
const deleteCategory = asyncHandler(async (req, res) => {
  const { error } = await supabase.from("categories").delete().eq("id", req.params.id);
  if (error) throw error;
  return success(res, 200, "Category deleted");
});

module.exports = {
  getCategories,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
};
