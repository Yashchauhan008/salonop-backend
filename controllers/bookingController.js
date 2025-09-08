const Booking = require("../models/BookingModel");
const Slot = require("../models/SlotModel");

// Create a new booking (lock slots first)
exports.createBooking = async (req, res) => {
  try {
    const { userId, salonId, serviceIds, slotIds } = req.body;

    // Check if slots exist and are available
    const slots = await Slot.find({ _id: { $in: slotIds } });
    if (!slots || slots.length !== slotIds.length) {
      return res.status(400).json({ message: "Invalid or missing slots" });
    }

    const unavailable = slots.filter(
      (s) => s.status === "booked" || s.status === "locked"
    );
    if (unavailable.length > 0) {
      return res.status(400).json({ message: "Some slots are already taken" });
    }

    // Lock slots
    await Slot.updateMany({ _id: { $in: slotIds } }, { $set: { status: "locked" } });

    // Create booking
    const booking = new Booking({
      userId,
      salonId,
      serviceIds,
      slotIds,
      status: "pending",
    });
    await booking.save();

    // AUTO-EXPIRE after 5 minutes if still pending
    setTimeout(async () => {
      const freshBooking = await Booking.findById(booking._id);
      if (freshBooking && freshBooking.status === "pending") {
        freshBooking.status = "cancelled";
        await freshBooking.save();

        await Slot.updateMany(
          { _id: { $in: freshBooking.slotIds } },
          { $set: { status: "available" } }
        );

        console.log(`Booking ${booking._id} expired & slots released`);
      }
    }, 5 * 60 * 1000); // 5 minutes

    res.status(201).json({ message: "Booking created, slots locked", booking });
  } catch (error) {
    res.status(500).json({ message: "Error creating booking", error: error.message });
  }
};


// Confirm booking (after payment or manual approval)
exports.confirmBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.status = "confirmed";
    await booking.save();

    // Mark slots as booked
    await Slot.updateMany(
      { _id: { $in: booking.slotIds } },
      { $set: { status: "booked" } }
    );

    res.status(200).json({ message: "Booking confirmed", booking });
  } catch (error) {
    res.status(500).json({ message: "Error confirming booking", error: error.message });
  }
};

// Cancel booking (release slots)
exports.cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.status = "cancelled";
    await booking.save();

    // Release slots back to available
    await Slot.updateMany(
      { _id: { $in: booking.slotIds } },
      { $set: { status: "available" } }
    );

    res.status(200).json({ message: "Booking cancelled, slots released", booking });
  } catch (error) {
    res.status(500).json({ message: "Error cancelling booking", error: error.message });
  }
};

// Get all bookings (with filters)
exports.getBookings = async (req, res) => {
  try {
    const { userId, salonId, status } = req.query;
    const filter = {};
    if (userId) filter.userId = userId;
    if (salonId) filter.salonId = salonId;
    if (status) filter.status = status;

    
    const bookings = await Booking.find(filter)
      .populate("userId", "name email")
      .populate("serviceIds", "name duration")
      .populate("slotIds")
      .populate("salonId", "name location");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings", error: error.message });
  }
};
