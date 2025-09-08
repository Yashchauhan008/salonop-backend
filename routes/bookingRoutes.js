const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");

// Create a booking (lock slots)
router.post("/", bookingController.createBooking);

// Confirm booking (mark slots as booked)
router.put("/:id/confirm", bookingController.confirmBooking);

// Cancel booking (release slots)
router.put("/:id/cancel", bookingController.cancelBooking);

// Get bookings (filter by userId, salonId, status)
router.get("/", bookingController.getBookings);

module.exports = router;
