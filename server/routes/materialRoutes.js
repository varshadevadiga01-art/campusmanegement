const express = require("express");
const router = express.Router();
const materialController = require("../controllers/materialController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/materials/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// Faculty upload materials
router.post(
  "/upload",
  auth,
  role("faculty"),
  upload.single("file"),
  materialController.uploadMaterial
);

// Get materials (everyone)
router.get("/", auth, materialController.getMaterials);

// Delete material
router.delete("/:id", auth, role("admin", "faculty"), materialController.deleteMaterial);

module.exports = router;
