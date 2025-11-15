const express = require("express");
const router = express.Router();
const timetableController = require("../controllers/timetableController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const multer = require("multer");

// Upload config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/timetables/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// Faculty upload timetable
router.post(
  "/upload",
  auth,
  role("faculty"),
  upload.single("file"),
  timetableController.uploadTimetable
);

// Get timetables (all users)
router.get("/", auth, timetableController.getTimetables);

// Delete timetable (admin + faculty)
router.delete("/:id", auth, role("admin", "faculty"), timetableController.deleteTimetable);

module.exports = router;
