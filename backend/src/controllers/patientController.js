const Patient = require("../models/Patient");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

exports.getPatients = asyncHandler(async (req, res) => {
  const patients = await Patient.find()
    .populate("user", "name email phone address isActive")
    .sort({ createdAt: -1 });

  res.json({ status: "success", count: patients.length, data: patients });
});

exports.getPatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id).populate("user", "name email phone address isActive");

  if (!patient) {
    throw new AppError("Patient not found.", 404);
  }

  if (req.user.role === "patient" && patient.user._id.toString() !== req.user._id.toString()) {
    throw new AppError("You can only view your own patient profile.", 403);
  }

  res.json({ status: "success", data: patient });
});

exports.getMyPatientProfile = asyncHandler(async (req, res) => {
  const patient = await Patient.findOne({ user: req.user._id }).populate("user", "name email phone address isActive");

  if (!patient) {
    throw new AppError("Patient profile not found.", 404);
  }

  res.json({ status: "success", data: patient });
});

exports.createPatient = asyncHandler(async (req, res) => {
  const { name, email, password, phone, address, dateOfBirth, gender, bloodGroup, emergencyContact, medicalHistory } =
    req.body;

  const user = await User.create({ name, email, password, phone, address, role: "patient" });
  const patient = await Patient.create({
    user: user._id,
    dateOfBirth,
    gender,
    bloodGroup,
    emergencyContact,
    medicalHistory
  });

  await patient.populate("user", "name email phone address isActive");
  res.status(201).json({ status: "success", data: patient });
});

exports.updatePatient = asyncHandler(async (req, res) => {
  const targetId = req.params.id;
  const patient = targetId
    ? await Patient.findById(targetId)
    : await Patient.findOne({ user: req.user._id });

  if (!patient) {
    throw new AppError("Patient not found.", 404);
  }

  if (req.user.role === "patient" && patient.user.toString() !== req.user._id.toString()) {
    throw new AppError("You can only update your own profile.", 403);
  }

  const patientFields = ["dateOfBirth", "gender", "bloodGroup", "allergies", "emergencyContact", "medicalHistory"];
  patientFields.forEach((field) => {
    if (req.body[field] !== undefined) patient[field] = req.body[field];
  });

  await patient.save();

  const userUpdates = {};
  ["name", "phone", "address"].forEach((field) => {
    if (req.body[field] !== undefined) userUpdates[field] = req.body[field];
  });
  if (Object.keys(userUpdates).length) {
    await User.findByIdAndUpdate(patient.user, userUpdates, { runValidators: true });
  }

  await patient.populate("user", "name email phone address isActive");
  res.json({ status: "success", data: patient });
});

exports.deletePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findById(req.params.id);

  if (!patient) {
    throw new AppError("Patient not found.", 404);
  }

  await User.findByIdAndUpdate(patient.user, { isActive: false });
  res.status(204).send();
});
