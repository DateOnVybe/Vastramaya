const express = require("express");
const router = express.Router();
const {
  getDashboardAnalytics,
  getOrdersSummary,
  getLowStockProducts,
  updateStock,
  getCustomers,
} = require("../controllers/admin.controller");
const { protect, authorize } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

router.use(protect, authorize("admin"));

router.get("/dashboard", getDashboardAnalytics);
router.get("/orders-summary", getOrdersSummary);
router.get("/inventory/low-stock", getLowStockProducts);
router.put("/inventory/:productId", validate(["stock_qty"]), updateStock);
router.get("/customers", getCustomers);

module.exports = router;