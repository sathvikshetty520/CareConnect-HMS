const { body } = require("express-validator");

exports.createAppointmentRules = [
  body("doctorId").isMongoId().withMessage("A valid doctor ID is required."),
  body("patientId").optional().isMongoId().withMessage("Patient ID must be valid."),
  body("appointmentDate").isISO8601().withMessage("Appointment date must be valid."),
  body("reason").trim().notEmpty().withMessage("Reason is required.")
];

exports.updateStatusRules = [
  body("status").isIn(["pending", "confirmed", "completed", "cancelled"]).withMessage("Invalid appointment status."),
  body("notes").optional().trim()
];
