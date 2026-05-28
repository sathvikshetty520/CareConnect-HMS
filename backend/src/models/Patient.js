const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    dateOfBirth: {
      type: Date
    },
    gender: {
      type: String,
      enum: ["female", "male", "other", ""],
      default: ""
    },
    bloodGroup: {
      type: String,
      trim: true,
      default: ""
    },
    allergies: {
      type: [String],
      default: []
    },
    emergencyContact: {
      type: String,
      trim: true,
      default: ""
    },
    medicalHistory: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);
