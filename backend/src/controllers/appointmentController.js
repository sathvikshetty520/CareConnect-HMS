const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

const appointmentPopulate = [
  { path: "doctor", populate: { path: "user", select: "name email phone" } },
  { path: "patient", populate: { path: "user", select: "name email phone address" } }
];

exports.getAppointments = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.user.role === "doctor") {
    const doctor = await Doctor.findOne({ user: req.user._id });
    filter.doctor = doctor?._id;
  }

  if (req.user.role === "patient") {
    const patient = await Patient.findOne({ user: req.user._id });
    filter.patient = patient?._id;
  }

  const appointments = await Appointment.find(filter)
    .populate(appointmentPopulate)
    .sort({ appointmentDate: -1 });

  res.json({ status: "success", count: appointments.length, data: appointments });
});

exports.createAppointment = asyncHandler(async (req, res) => {
  const { doctorId, patientId, appointmentDate, reason, notes } = req.body;

  const doctor = await Doctor.findById(doctorId);
  if (!doctor) {
    throw new AppError("Doctor not found.", 404);
  }

  let patient;
  if (req.user.role === "patient") {
    patient = await Patient.findOne({ user: req.user._id });
  } else {
    patient = await Patient.findById(patientId);
  }

  if (!patient) {
    throw new AppError("Patient not found.", 404);
  }

  const appointment = await Appointment.create({
    doctor: doctor._id,
    patient: patient._id,
    appointmentDate,
    reason,
    notes
  });

  await appointment.populate(appointmentPopulate);
  res.status(201).json({ status: "success", data: appointment });
});

exports.updateAppointmentStatus = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    throw new AppError("Appointment not found.", 404);
  }

  if (req.user.role === "doctor") {
    const doctor = await Doctor.findOne({ user: req.user._id });
    if (!doctor || appointment.doctor.toString() !== doctor._id.toString()) {
      throw new AppError("You can only update your assigned appointments.", 403);
    }
  }

  appointment.status = status;
  if (notes !== undefined) appointment.notes = notes;
  await appointment.save();

  await appointment.populate(appointmentPopulate);
  res.json({ status: "success", data: appointment });
});

exports.getAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id).populate(appointmentPopulate);

  if (!appointment) {
    throw new AppError("Appointment not found.", 404);
  }

  res.json({ status: "success", data: appointment });
});
