console.log("Server file loaded...");

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import contactRoutes from "./contactRoutes.js";  // ✅ correct import

const app = express();
app.use(cors());
app.use(express.json());

// 🚀 Mongoose Connection
mongoose
  .connect("mongodb://localhost:27017/eshop")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Working!");
});

// ✅ Contact Routes (IMPORTANT — correct position)
app.use("/api/contact", contactRoutes);

// Start Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
