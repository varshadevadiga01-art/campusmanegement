const Complaint = require("../models/Complaint");

exports.createComplaint = async (req, res) => {
  try {
    const { title, message } = req.body;

    const complaint = await Complaint.create({
      user: req.user.id,
      title,
      message,
    });

    res.json({ message: "Complaint submitted", complaint });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyComplaints = async (req, res) => {
  try {
    const list = await Complaint.find({ user: req.user.id });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllComplaints = async (req, res) => {
  try {
    const list = await Complaint.find().populate("user");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateComplaintStatus = async (req, res) => {
  try {
    const { status, response } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status, response },
      { new: true }
    );

    res.json({ message: "Complaint updated", complaint });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
