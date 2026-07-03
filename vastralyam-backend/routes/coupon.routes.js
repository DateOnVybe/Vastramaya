const express = require("express");
const router = express.Router();
const {
  getCoupons,
  validateCoupon,
  createCoupon,
  updateCoupon,
  deleteCoupon,
} = require("../controllers/coupon.controller");
const { protect, authorize } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

router.post("/validate", protect, validate(["code", "subtotal"]), validateCoupon);

// Admin
router.get("/", protect, authorize("admin"), getCoupons);
router.post("/", protect, authorize("admin"), validate(["code", "discount_type", "discount_value"]), createCoupon);
router.put("/:id", protect, authorize("admin"), updateCoupon);
router.delete("/:id", protect, authorize("admin"), deleteCoupon);

module.exports = router;
