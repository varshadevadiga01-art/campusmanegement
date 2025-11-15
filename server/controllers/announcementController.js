const Announcement = require("../models/Announcement");

exports.createAnnouncement = async (req, res) => {
  try {
    const { title, message, targetRole, department } = req.body;

    const announce = await Announcement.create({
      title,
      message,
      targetRole,
      department: department || null,
      postedBy: req.user.id,
    });

    res.json({ message: "Announcement created", announce });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAnnouncements = async (req, res) => {
  try {
    const { role, department } = req.query;

    const filter = {};
    if (role) filter.targetRole = { $in: ["all", role] };
    if (department) filter.department = department;

    const list = await Announcement.find(filter).populate("postedBy");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
