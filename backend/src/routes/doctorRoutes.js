const express = require("express");
const doctorController = require("../controllers/doctorController");
const { protect, restrictTo } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { createDoctorRules, updateDoctorRules } = require("../validations/doctorValidation");

const router = express.Router();

/**
 * @swagger
 * /api/doctors:
 *   get:
 *     summary: List active doctors
 *     tags: [Doctors]
 */
router.get("/", protect, doctorController.getDoctors);
router.get("/:id", protect, doctorController.getDoctor);
router.post("/", protect, restrictTo("admin"), createDoctorRules, validate, doctorController.createDoctor);
router.patch("/:id", protect, restrictTo("admin"), updateDoctorRules, validate, doctorController.updateDoctor);
router.delete("/:id", protect, restrictTo("admin"), doctorController.deleteDoctor);

module.exports = router;
