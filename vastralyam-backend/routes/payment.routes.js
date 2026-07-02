const express = require("express");
const router = express.Router();
const {
  createPayment,
  confirmPayment,
  getPaymentsForOrder,
} = require("../controllers/payment.controller");
const { protect } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

router.post("/:orderId", protect, validate(["method"]), createPayment);
router.post("/:orderId/confirm", validate(["status"]), confirmPayment); // gateway webhook
router.get("/:orderId", protect, getPaymentsForOrder);

module.exports = router;
