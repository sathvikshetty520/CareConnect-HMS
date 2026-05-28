const express = require("express");
const appointmentController = require("../controllers/appointmentController");
const { protect, restrictTo } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { createAppointmentRules, updateStatusRules } = require("../validations/appointmentValidation");

const router = express.Router();

router.use(protect);

/**
 * @swagger
 * /api/appointments:
 *   get:
 *     summary: List appointments for the current role
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 */
router.get("/", appointmentController.getAppointments);
router.get("/:id", appointmentController.getAppointment);
router.post("/", restrictTo("admin", "patient"), createAppointmentRules, validate, appointmentController.createAppointment);
router.patch(
  "/:id/status",
  restrictTo("admin", "doctor"),
  updateStatusRules,
  validate,
  appointmentController.updateAppointmentStatus
);

module.exports = router;
