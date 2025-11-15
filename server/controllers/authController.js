const User = require("../models/User");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, department, year, registerNumber, facultyId } = req.body;

    let userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({ name, email, password: hashed, role });
    await user.save();

    if (role === "student") {
      const student = await Student.create({
        user: user._id,
        year,
        registerNumber,
        department,
      });
      user.student = student._id;
    }

    if (role === "faculty") {
      const faculty = await Faculty.create({
        user: user._id,
        facultyId,
        department,
      });
      user.faculty = faculty._id;
    }

    await user.save();

    res.json({ message: "Registration successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).populate("student").populate("faculty");

    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: err.message
