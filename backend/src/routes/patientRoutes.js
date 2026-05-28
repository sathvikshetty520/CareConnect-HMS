const express = require("express");
const patientController = require("../controllers/patientController");
const { protect, restrictTo } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { createPatientRules, updatePatientRules } = require("../validations/patientValidation");

const router = express.Router();

router.use(protect);

router.get("/me", restrictTo("patient"), patientController.getMyPatientProfile);
router.patch("/me", restrictTo("patient"), updatePatientRules, validate, patientController.updatePatient);
router.get("/", restrictTo("admin", "doctor"), patientController.getPatients);
router.get("/:id", restrictTo("admin", "doctor", "patient"), patientController.getPatient);
router.post("/", restrictTo("admin"), createPatientRules, validate, patientController.createPatient);
router.patch("/:id", restrictTo("admin"), updatePatientRules, validate, patientController.updatePatient);
router.delete("/:id", restrictTo("admin"), patientController.deletePatient);

module.exports = router;
