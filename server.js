const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
const contactRoutes = require("./route/contactRoute");
app.use("/api", contactRoutes);

// ✅ Default Route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// ✅ Pehle DB connect karo, PHIR server start karo
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Atlas Connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ DB Error:", err);
    process.exit(1);
  });