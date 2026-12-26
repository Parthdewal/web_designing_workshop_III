
const express = require("express");
const router = express.Router();

const FoodItem = require("../models/FoodItem");

// POST - Add a new food item
router.post("/", async (req, res) => {
  try {
    const { name, description, price, category, image, isAvailable } = req.body;

    const foodItem = await FoodItem.create({
      name,
      description,
      price,
      category,
      image,
      isAvailable
    });

    res.status(201).json({
      success: true,
      message: "Food item added successfully",
      foodItem
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to add food item",
      error: error.message
    });
  }
});

// GET - All food items
router.get("/", async (req, res) => {
  try {
    const foodItems = await FoodItem.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: foodItems.length,
      foodItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch food items",
      error: error.message
    });
  }
});

// GET - Single food item
router.get("/:id", async (req, res) => {
  try {
    const foodItem = await FoodItem.findById(req.params.id);

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found"
      });
    }

    res.status(200).json({
      success: true,
      foodItem
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid food item ID",
      error: error.message
    });
  }
});

module.exports = router;
