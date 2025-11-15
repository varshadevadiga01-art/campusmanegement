const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Only Admin
router.get("/dashboard", auth, role("admin"), adminController.getDashboardStats);
router.get("/users", auth, role("admin"), adminController.getAllUsers);

module.exports = router;
