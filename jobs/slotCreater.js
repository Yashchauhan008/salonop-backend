const Slot = require("../models/Slot");
const Schedule = require("../models/ScheduleModel");
const cron = require("node-cron");



cron.schedule("0 0 * * *", async () => {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const dateStr = tomorrow.toISOString().split("T")[0];

  const schedules = await Schedule.find();
  for (let s of schedules) {
    const exists = await Slot.findOne({ salonId: s.salonId, date: dateStr });
    if (!exists) {
      await generateSlotsForDate(s.salonId, dateStr);
    }
  }
});
