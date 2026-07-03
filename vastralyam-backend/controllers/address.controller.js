const asyncHandler = require("express-async-handler");
const supabase = require("../config/supabase");
const { success, failure } = require("../utils/apiResponse");

// @route   GET /api/addresses
const getAddresses = asyncHandler(async (req, res) => {
  const { data, error } = await supabase
    .from("addresses")
    .select("*")
    .eq("user_id", req.user.id)
    .order("is_default", { ascending: false });

  if (error) throw error;
  return success(res, 200, "Addresses fetched", data);
});

// @route   POST /api/addresses
const createAddress = asyncHandler(async (req, res) => {
  const payload = { ...req.body, user_id: req.user.id };

  if (payload.is_default) {
    await supabase.from("addresses").update({ is_default: false }).eq("user_id", req.user.id);
  }

  const { data, error } = await supabase.from("addresses").insert([payload]).select().single();
  if (error) throw error;
  return success(res, 201, "Address added", data);
});

// @route   PUT /api/addresses/:id
const updateAddress = asyncHandler(async (req, res) => {
  const { data: existing } = await supabase
    .from("addresses")
    .select("id")
    .eq("id", req.params.id)
    .eq("user_id", req.user.id)
    .single();

  if (!existing) return failure(res, 404, "Address not found");

  if (req.body.is_default) {
    await supabase.from("addresses").update({ is_default: false }).eq("user_id", req.user.id);
  }

  const { data, error } = await supabase
    .from("addresses")
    .update(req.body)
    .eq("id", req.params.id)
    .select()
    .single();

  if (error) throw error;
  return success(res, 200, "Address updated", data);
});

// @route   DELETE /api/addresses/:id
const deleteAddress = asyncHandler(async (req, res) => {
  const { error } = await supabase
    .from("addresses")
    .delete()
    .eq("id", req.params.id)
    .eq("user_id", req.user.id);

  if (error) throw error;
  return success(res, 200, "Address removed");
});

module.exports = { getAddresses, createAddress, updateAddress, deleteAddress };
