const express = require("express");
const router = express.Router();
const {
  getAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
} = require("../controllers/address.controller");
const { protect } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

router.use(protect);

router.get("/", getAddresses);
router.post(
  "/",
  validate(["full_name", "phone", "address_line1", "city", "state", "pincode"]),
  createAddress
);
router.put("/:id", updateAddress);
router.delete("/:id", deleteAddress);

module.exports = router;
