// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config();
// require("./jobs/slotCleaner");

const userRoutes = require("./routes/userRoutes");
const salonRoutes = require("./routes/salonRoutes");
const slotRoutes = require("./routes/slotRoutes");
const bookingRoutes  = require("./routes/bookingRoutes");
const serviceRoutes  = require("./routes/serviceRoutes");



const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Routes
app.get("/", (req, res) => {
  res.send("Saloon API is running");
});


app.use("/api/services/:salonId", serviceRoutes);
app.use("/api/users/:salonId", userRoutes);
app.use("/api/salons", salonRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/booking",bookingRoutes)



// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
