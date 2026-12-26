
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const foodRoutes = require("./routes/foodRoutes");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/food", foodRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to QuickBite API!");
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "QuickBite backend is running successfully"
  });
});

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`QuickBite server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start QuickBite server:", error.message);
    process.exit(1);
  }
};

startServer();
