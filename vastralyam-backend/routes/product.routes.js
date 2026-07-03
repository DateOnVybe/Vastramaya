const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
} = require("../controllers/product.controller");
const { protect, authorize } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

router.get("/", getProducts);
router.get("/:slug", getProductBySlug);
router.post("/:id/reviews", protect, validate(["rating"]), addReview);

// Admin
router.post("/", protect, authorize("admin"), validate(["name", "price"]), createProduct);
router.put("/:id", protect, authorize("admin"), updateProduct);
router.delete("/:id", protect, authorize("admin"), deleteProduct);

module.exports = router;
