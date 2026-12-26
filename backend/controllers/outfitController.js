
const Outfit = require("../models/Outfit");

const getOutfits = async (req, res) => {
  try {
    const outfits = await Outfit.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json(outfits);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch outfits." });
  }
};

const saveOutfit = async (req, res) => {
  try {
    const { title, occasion, image } = req.body;

    if (!image || typeof image !== "string" || !image.startsWith("data:image/")) {
      return res.status(400).json({
        message: "A valid outfit image is required.",
      });
    }

    const outfit = await Outfit.create({
      user: req.user.id,
      title: title || "My Outfit",
      occasion: occasion || "Personal Style",
      image,
    });

    res.status(201).json({
      message: "Outfit saved successfully!",
      outfit,
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to save outfit." });
  }
};

const toggleFavorite = async (req, res) => {
  try {
    const outfit = await Outfit.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!outfit) {
      return res.status(404).json({ message: "Outfit not found." });
    }

    outfit.favorite = !outfit.favorite;
    await outfit.save();

    res.status(200).json({
      message: "Favourite updated.",
      outfit,
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to update favourite." });
  }
};

const deleteOutfit = async (req, res) => {
  try {
    const outfit = await Outfit.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!outfit) {
      return res.status(404).json({ message: "Outfit not found." });
    }

    res.status(200).json({ message: "Outfit deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete outfit." });
  }
};

module.exports = {
  getOutfits,
  saveOutfit,
  toggleFavorite,
  deleteOutfit,
};
