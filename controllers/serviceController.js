const Service = require("../models/ServiceModel");

// ✅ Create Service under a Salon
exports.createService = async (req, res) => {
  try {
    const { salonId } = req.params;
    const { name, price, duration, status } = req.body;

    const service = new Service({
      salonId,
      name,
      price,
      duration,
      status,
    });

    await service.save();
    res.status(201).json({ message: "Service created successfully", service });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Get All Services of a Salon
exports.getServices = async (req, res) => {
  try {
    const { salonId } = req.params;
    const services = await Service.find({ salonId });
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Single Service
exports.getServiceById = async (req, res) => {
  try {
    const { salonId, serviceId } = req.params;
    const service = await Service.findOne({ _id: serviceId, salonId });
    if (!service) return res.status(404).json({ message: "Service not found" });
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update Service
exports.updateService = async (req, res) => {
  try {
    const { salonId, serviceId } = req.params;
    const updates = req.body;

    const service = await Service.findOneAndUpdate(
      { _id: serviceId, salonId },
      updates,
      { new: true, runValidators: true }
    );

    if (!service) return res.status(404).json({ message: "Service not found" });
    res.json({ message: "Service updated successfully", service });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete Service
exports.deleteService = async (req, res) => {
  try {
    const { salonId, serviceId } = req.params;

    const service = await Service.findOneAndDelete({ _id: serviceId, salonId });
    if (!service) return res.status(404).json({ message: "Service not found" });

    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
