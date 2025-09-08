const Slot = require("../models/SlotModel");

// Create new slot
exports.createSlot = async (req, res) => {
  try {
    const { salonId, date, startTime, endTime } = req.body;

    const slot = new Slot({
      salonId,
      date,
      startTime,
      endTime,
    });

    await slot.save();
    res.status(201).json({ message: "Slot created successfully", slot });
  } catch (error) {
    res.status(500).json({ message: "Error creating slot", error: error.message });
  }
};

// Get all slots for a salon on a date
exports.getSlots = async (req, res) => {
  try {
    const { salonId, date } = req.query;

    const filter = {};
    if (salonId) filter.salonId = salonId;
    if (date) filter.date = date;

    const slots = await Slot.find(filter).sort({ startTime: 1 });
    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({ message: "Error fetching slots", error: error.message });
  }
};



// Update slot (e.g., change status or timings)
exports.updateSlot = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const slot = await Slot.findByIdAndUpdate(id, updates, { new: true });
    if (!slot) return res.status(404).json({ message: "Slot not found" });

    res.status(200).json({ message: "Slot updated", slot });
  } catch (error) {
    res.status(500).json({ message: "Error updating slot", error: error.message });
  }
};

// Delete slot
exports.deleteSlot = async (req, res) => {
  try {
    const { id } = req.params;
    const slot = await Slot.findByIdAndDelete(id);

    if (!slot) return res.status(404).json({ message: "Slot not found" });

    res.status(200).json({ message: "Slot deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting slot", error: error.message });
  }
};
