const Student = require("../models/Student");

exports.getProfile = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user.id })
      .populate("department");

    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const list = await Student.find().populate("user").populate("department");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
