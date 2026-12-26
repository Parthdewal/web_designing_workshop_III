
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const FoodItem = require("./models/FoodItem");

const foodItems = [
  {
    name: "Cheese Burst Pizza",
    description: "Loaded with mozzarella cheese and rich pizza sauce",
    price: 399,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Farmhouse Deluxe",
    description: "Loaded with capsicum onion tomato and mushrooms",
    price: 379,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Double Cheese Burger",
    description: "Double cheese crispy patty and signature sauce",
    price: 199,
    category: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Spicy Paneer Burger",
    description: "Spicy paneer patty with fresh lettuce and creamy sauce",
    price: 179,
    category: "Burger",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "White Sauce Pasta",
    description: "Creamy Alfredo pasta with herbs and parmesan",
    price: 229,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Red Sauce Penne",
    description: "Penne pasta tossed in a rich tomato sauce",
    price: 219,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Loaded French Fries",
    description: "Golden crispy fries topped with seasoning",
    price: 129,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Cheesy Garlic Bread",
    description: "Toasted garlic bread topped with melted cheese",
    price: 149,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1619531040576-f9416740661b?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Chocolate Milkshake",
    description: "Thick chocolate milkshake with a creamy finish",
    price: 159,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Strawberry Shake",
    description: "Refreshing strawberry milkshake",
    price: 149,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Oreo Dessert",
    description: "Creamy chocolate cookie dessert",
    price: 179,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Chocolate Brownie",
    description: "Rich chocolate brownie with a soft centre",
    price: 139,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Veg Spring Rolls",
    description: "Crispy rolls filled with seasoned vegetables",
    price: 159,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Paneer Cheese Pizza",
    description: "Indian-style paneer pizza with cheese and spices",
    price: 359,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900&auto=format&fit=crop",
    isAvailable: true
  },
  {
    name: "Classic Veg Sandwich",
    description: "Fresh vegetable sandwich with creamy dressing",
    price: 119,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&auto=format&fit=crop",
    isAvailable: true
  }
];

const seedFood = async () => {
  try {
    await connectDB();

    const result = await FoodItem.insertMany(foodItems);

    console.log(`${result.length} new food items added successfully!`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Food seeding failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedFood();
