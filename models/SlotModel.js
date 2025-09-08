const mongoose = require("mongoose");


const slotSchema = new mongoose.Schema({
    salonId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Salon",
          required: true,
        },
    date: { type: String, required: true },  
    startTime: { type: String, required: true }, 
    endTime: { type: String, required: true },   
    status: { type: String, enum: ["available", "locked", "booked"], default: "available" },
    lockedAt: { type: Date }, // new field

    

});

module.exports = mongoose.model("Slot", slotSchema);
