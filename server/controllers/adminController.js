const User = require("../models/User");
const Complaint = require("../models/Complaint");

exports.getDashboardStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const complaints = await Complaint.countDocuments();

    res.json({ users, complaints });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const list = await User.find().populate("student").populate("faculty");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
