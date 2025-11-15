const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Student only routes
router.get("/profile", auth, role("student"), studentController.getProfile);

// Admin access to all students
router.get("/all", auth, role("admin"), studentController.getAllStudents);

module.exports = router;
