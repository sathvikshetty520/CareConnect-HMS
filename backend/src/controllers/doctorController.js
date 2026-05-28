const Doctor = require("../models/Doctor");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

exports.getDoctors = asyncHandler(async (req, res) => {
  const doctors = await Doctor.find()
    .populate("user", "name email phone address isActive")
    .sort({ createdAt: -1 });

  res.json({ status: "success", count: doctors.length, data: doctors });
});

exports.getDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id).populate("user", "name email phone address isActive");

  if (!doctor) {
    throw new AppError("Doctor not found.", 404);
  }

  res.json({ status: "success", data: doctor });
});

exports.createDoctor = asyncHandler(async (req, res) => {
  const { name, email, password, phone, address, specialization, qualification, experienceYears, consultationFee } =
    req.body;

  const user = await User.create({ name, email, password, phone, address, role: "doctor" });
  const doctor = await Doctor.create({
    user: user._id,
    specialization,
    qualification,
    experienceYears,
    consultationFee
  });

  await doctor.populate("user", "name email phone address isActive");
  res.status(201).json({ status: "success", data: doctor });
});

exports.updateDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);

  if (!doctor) {
    throw new AppError("Doctor not found.", 404);
  }

  const doctorFields = ["specialization", "qualification", "experienceYears", "consultationFee", "availability"];
  doctorFields.forEach((field) => {
    if (req.body[field] !== undefined) doctor[field] = req.body[field];
  });

  await doctor.save();

  const userUpdates = {};
  ["name", "phone", "address"].forEach((field) => {
    if (req.body[field] !== undefined) userUpdates[field] = req.body[field];
  });
  if (Object.keys(userUpdates).length) {
    await User.findByIdAndUpdate(doctor.user, userUpdates, { runValidators: true });
  }

  await doctor.populate("user", "name email phone address isActive");
  res.json({ status: "success", data: doctor });
});

exports.deleteDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);

  if (!doctor) {
    throw new AppError("Doctor not found.", 404);
  }

  await User.findByIdAndUpdate(doctor.user, { isActive: false });
  res.status(204).send();
});
