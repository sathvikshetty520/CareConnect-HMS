const { body } = require("express-validator");

exports.createDoctorRules = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").isEmail().withMessage("A valid email is required.").normalizeEmail(),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters."),
  body("specialization").trim().notEmpty().withMessage("Specialization is required."),
  body("experienceYears").optional().isInt({ min: 0 }).withMessage("Experience must be 0 or greater."),
  body("consultationFee").optional().isFloat({ min: 0 }).withMessage("Consultation fee must be 0 or greater.")
];

exports.updateDoctorRules = [
  body("specialization").optional().trim().notEmpty().withMessage("Specialization cannot be empty."),
  body("experienceYears").optional().isInt({ min: 0 }).withMessage("Experience must be 0 or greater."),
  body("consultationFee").optional().isFloat({ min: 0 }).withMessage("Consultation fee must be 0 or greater."),
  body("availability").optional().isArray().withMessage("Availability must be an array.")
];
