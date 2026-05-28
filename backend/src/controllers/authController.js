const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const signToken = require("../utils/token");

const buildUserPayload = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  phone: user.phone,
  address: user.address
});

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role = "patient", phone, address, specialization } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError("Email is already registered.", 409);
  }

  const user = await User.create({ name, email, password, role, phone, address });

  if (role === "doctor") {
    await Doctor.create({
      user: user._id,
      specialization: specialization || "General Medicine"
    });
  }

  if (role === "patient") {
    await Patient.create({ user: user._id });
  }

  res.status(201).json({
    status: "success",
    token: signToken(user),
    user: buildUserPayload(user)
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError("Invalid email or password.", 401);
  }

  res.json({
    status: "success",
    token: signToken(user),
    user: buildUserPayload(user)
  });
});

exports.getMe = asyncHandler(async (req, res) => {
  res.json({
    status: "success",
    user: buildUserPayload(req.user)
  });
});
