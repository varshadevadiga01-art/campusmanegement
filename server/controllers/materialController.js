const Material = require("../models/Material");

exports.uploadMaterial = async (req, res) => {
  try {
    const { title, subject, department, year } = req.body;

    const material = await Material.create({
      title,
      subject,
      department,
      year,
      uploadedBy: req.user.id,
      fileUrl: `/uploads/materials/${req.file.filename}`,
    });

    res.json({ message: "Material uploaded", material });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMaterials = async (req, res) => {
  try {
    const { department, year } = req.query;

    const filter = {};
    if (department) filter.department = department;
    if (year) filter.year = year;

    const list = await Material.find(filter).populate("department");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteMaterial = async (req, res) => {
  try {
    await Material.findByIdAndDelete(req.params.id);
    res.json({ message: "Material deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
