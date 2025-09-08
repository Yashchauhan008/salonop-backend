const User = require("../models/UserModel");

// ✅ Create User under a Salon
exports.createUser = async (req, res) => {
  try {
    const { salonId } = req.params; 
    const { name, email, phone, password, role } = req.body;

    const user = new User({
      salonId,
      name,
      email,
      phone,
      passwordHash: password,
      role,
    });

    await user.save();
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Get All Users for a Salon
exports.getUsersBySalon = async (req, res) => {
  try {
    const { salonId } = req.params;
    const users = await User.find({ salonId }).populate("salonId", "name");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update User inside a Salon
exports.updateUser = async (req, res) => {
  try {
    const { salonId, userId } = req.params;
    const updates = req.body;

    if (updates.password) {
      updates.passwordHash = updates.password;
      delete updates.password;
    }

    const user = await User.findOneAndUpdate(
      { _id: userId, salonId }, // ensure user belongs to this salon
      updates,
      { new: true, runValidators: true }
    );

    if (!user) return res.status(404).json({ message: "User not found in this salon" });
    res.json({ message: "User updated successfully", user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete User from a Salon
exports.deleteUser = async (req, res) => {
  try {
    const { salonId, userId } = req.params;

    const user = await User.findOneAndDelete({ _id: userId, salonId });
    if (!user) return res.status(404).json({ message: "User not found in this salon" });

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
