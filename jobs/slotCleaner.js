const cron = require("node-cron");
const Slot = require("../models/SlotModel");

// Utility to parse "HH:mm" -> minutes
const timeToMinutes = (timeStr) => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
};

// Run every minute -> "*/1 * * * *"
cron.schedule("*/1 * * * *", async () => {
  try {
    const now = new Date();
    const today = now.toISOString().split("T")[0];
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const slots = await Slot.find({ date: today });
    let expiredSlotIds = [];

    for (let slot of slots) {
      const endMinutes = timeToMinutes(slot.endTime);
      if (endMinutes < currentMinutes) {
        expiredSlotIds.push(slot._id);
      }
    }

    if (expiredSlotIds.length > 0) {
      await Slot.deleteMany({ _id: { $in: expiredSlotIds } });
      console.log(`🗑️ Removed ${expiredSlotIds.length} expired slots`);
    } else {
      console.log("✅ No expired slots to remove");
    }
  } catch (error) {
    console.error("Error in slot cleanup job:", error);
  }
});
