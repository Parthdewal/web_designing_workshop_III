
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    // Personal Information
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    studentId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    rollNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    phone: {
      type: String,
      required: true
    },
    dateOfBirth: Date,
    gender: String,
    address: String,

    // Academic Information
    department: {
      type: String,
      required: true
    },
    course: {
      type: String,
      required: true
    },
    semester: {
      type: Number,
      required: true,
      min: 1,
      max: 12
    },
    section: String,
    batch: String,
    cgpa: {
      type: Number,
      default: 0,
      min: 0,
      max: 10
    },
    backlogs: {
      type: Number,
      default: 0,
      min: 0
    },

    // Attendance Information
    attendance: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    totalClasses: {
      type: Number,
      default: 0
    },
    attendedClasses: {
      type: Number,
      default: 0
    },

    // Placement Information
    placementStatus: {
      type: String,
      enum: ["Not Eligible", "Preparing", "Eligible", "Placed"],
      default: "Preparing"
    },
    skills: {
      type: [String],
      default: []
    },
    certifications: {
      type: [String],
      default: []
    },
    internshipExperience: {
      type: String,
      default: ""
    },
    companyName: {
      type: String,
      default: ""
    },
    package: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Student", studentSchema);
