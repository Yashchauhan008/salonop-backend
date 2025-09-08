const Salon = require("../models/SaloonModel");

// ✅ Create Salon
exports.createSalon = async (req, res) => {
  try {
    const salon = new Salon(req.body);
    await salon.save();
    res.status(201).json({ message: "Salon created successfully", salon });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Get All Salons
exports.getSalons = async (req, res) => {
  try {
    const salons = await Salon.find();
    res.json(salons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Salon by ID
exports.getSalonById = async (req, res) => {
  try {
    const salon = await Salon.findById(req.params.id);
    if (!salon) return res.status(404).json({ message: "Salon not found" });
    res.json(salon);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update Salon
exports.updateSalon = async (req, res) => {
  try {
    const salon = await Salon.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!salon) return res.status(404).json({ message: "Salon not found" });
    res.json({ message: "Salon updated successfully", salon });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete Salon
exports.deleteSalon = async (req, res) => {
  try {
    const salon = await Salon.findByIdAndDelete(req.params.id);
    if (!salon) return res.status(404).json({ message: "Salon not found" });
    res.json({ message: "Salon deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
