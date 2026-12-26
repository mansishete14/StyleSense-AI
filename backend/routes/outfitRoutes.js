
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getOutfits,
  saveOutfit,
  toggleFavorite,
  deleteOutfit,
} = require("../controllers/outfitController");

router.use(protect);

router.get("/", getOutfits);
router.post("/", saveOutfit);
router.patch("/:id/favorite", toggleFavorite);
router.delete("/:id", deleteOutfit);

module.exports = router;