const mongoose = require("mongoose");


const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  serviceIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true }],
  slotIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Slot", required: true }], // multiple slots
  status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);
