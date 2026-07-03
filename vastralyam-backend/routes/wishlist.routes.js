const express = require("express");
const router = express.Router();
const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} = require("../controllers/wishlist.controller");
const { protect } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

router.use(protect);

router.get("/", getWishlist);
router.post("/", validate(["productId"]), addToWishlist);
router.delete("/:productId", removeFromWishlist);

module.exports = router;
