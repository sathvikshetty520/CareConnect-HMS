const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    specialization: {
      type: String,
      required: [true, "Specialization is required."],
      trim: true
    },
    qualification: {
      type: String,
      trim: true,
      default: ""
    },
    experienceYears: {
      type: Number,
      min: 0,
      default: 0
    },
    consultationFee: {
      type: Number,
      min: 0,
      default: 0
    },
    availability: {
      type: [String],
      default: ["Mon 09:00-13:00", "Wed 09:00-13:00", "Fri 14:00-18:00"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
