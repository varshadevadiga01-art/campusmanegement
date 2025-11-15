const express = require("express");
const router = express.Router();
const complaintController = require("../controllers/complaintController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Student submit complaint
router.post("/create", auth, role("student"), complaintController.createComplaint);

// Student view their complaints
router.get("/my", auth, role("student"), complaintController.getMyComplaints);

// Admin view all complaints
router.get("/all", auth, role("admin"), complaintController.getAllComplaints);

// Admin update complaint
router.put(
  "/update/:id",
  auth,
  role("admin"),
  complaintController.updateComplaintStatus
);

module.exports = router;
