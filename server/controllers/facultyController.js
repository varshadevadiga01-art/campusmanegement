const Faculty = require("../models/Faculty");

exports.getProfile = async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ user: req.user.id })
      .populate("department");

    res.json(faculty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllFaculty = async (req, res) => {
  try {
    const list = await Faculty.find().populate("user").populate("department");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
