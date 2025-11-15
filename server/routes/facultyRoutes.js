const express = require("express");
const router = express.Router();
const facultyController = require("../controllers/facultyController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Faculty only routes
router.get("/profile", auth, role("faculty"), facultyController.getProfile);

// Admin access to all faculty
router.get("/all", auth, role("admin"), facultyController.getAllFaculty);

module.exports = router;
