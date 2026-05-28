const { body } = require("express-validator");

exports.createPatientRules = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").isEmail().withMessage("A valid email is required.").normalizeEmail(),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters."),
  body("gender").optional().isIn(["female", "male", "other", ""]).withMessage("Invalid gender."),
  body("dateOfBirth").optional().isISO8601().withMessage("Date of birth must be a valid date.")
];

exports.updatePatientRules = [
  body("gender").optional().isIn(["female", "male", "other", ""]).withMessage("Invalid gender."),
  body("dateOfBirth").optional().isISO8601().withMessage("Date of birth must be a valid date."),
  body("allergies").optional().isArray().withMessage("Allergies must be an array.")
];
