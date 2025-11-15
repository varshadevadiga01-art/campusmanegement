const Timetable = require("../models/Timetable");

exports.uploadTimetable = async (req, res) => {
  try {
    const { department, year } = req.body;

    const timetable = await Timetable.create({
      department,
      year,
      uploadedBy: req.user.id,
      fileUrl: `/uploads/timetables/${req.file.filename}`,
    });

    res.json({ message: "Timetable uploaded", timetable });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTimetables = async (req, res) => {
  try {
    const { department, year } = req.query;

    const filter = {};
    if (department) filter.department = department;
    if (year) filter.year = year;

    const list = await Timetable.find(filter).populate("department");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTimetable = async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);
    res.json({ message: "Timetable deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
