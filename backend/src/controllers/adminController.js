const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

exports.getAnalytics = asyncHandler(async (req, res) => {
  const [totalDoctors, totalPatients, totalAppointments, pendingAppointments, completedAppointments, statusBreakdown] =
    await Promise.all([
      Doctor.countDocuments(),
      Patient.countDocuments(),
      Appointment.countDocuments(),
      Appointment.countDocuments({ status: "pending" }),
      Appointment.countDocuments({ status: "completed" }),
      Appointment.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }])
    ]);

  const recentAppointments = await Appointment.find()
    .populate({ path: "doctor", populate: { path: "user", select: "name email" } })
    .populate({ path: "patient", populate: { path: "user", select: "name email" } })
    .sort({ appointmentDate: -1 })
    .limit(6);

  res.json({
    status: "success",
    data: {
      totals: {
        doctors: totalDoctors,
        patients: totalPatients,
        appointments: totalAppointments,
        pending: pendingAppointments,
        completed: completedAppointments
      },
      statusBreakdown: statusBreakdown.map((item) => ({ status: item._id, count: item.count })),
      recentAppointments
    }
  });
});

exports.getUsers = asyncHandler(async (req, res) => {
  const filter = req.query.role ? { role: req.query.role } : {};
  const users = await User.find(filter).select("-password").sort({ createdAt: -1 });

  res.json({ status: "success", count: users.length, data: users });
});
