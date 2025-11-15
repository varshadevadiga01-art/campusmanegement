const express = require("express");
const router = express.Router();
const announcementController = require("../controllers/announcementController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Admin + Faculty create announcements
router.post(
  "/create",
  auth,
  role("admin", "faculty"),
  announcementController.createAnnouncement
);

// Everyone reads announcements
router.get("/", auth, announcementController.getAnnouncements);

module.exports = router;
