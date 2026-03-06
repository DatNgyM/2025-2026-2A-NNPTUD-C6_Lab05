const express = require("express");
const mongoose = require("mongoose");

const roleRoutes = require("./routes/roleRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Kết nối MongoDB (đổi connection string theo môi trường của bạn)
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/lab05";
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/roles", roleRoutes);
app.use("/api/users", userRoutes);

module.exports = app;
