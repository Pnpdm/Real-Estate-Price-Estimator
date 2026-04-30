const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const propertyRoutes = require("./routes/property");
const authRoutes = require("./routes/auth");
const purchaseRoutes = require("./routes/purchase");

dotenv.config();
connectDB();

const app = express(); // ✅ FIRST create app

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/properties", propertyRoutes); // ✅ NOW use routes
app.use("/api/auth", authRoutes);
app.use("/api/purchase", purchaseRoutes);

// Test route
app.get("/", (req, res) => {
  res.send({ message: "PropSense API is running." });
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});