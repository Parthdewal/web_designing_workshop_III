
const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// GET all students with optional search and filters
router.get("/", async (req, res) => {
  try {
    const { search, department, semester } = req.query;

    const filter = {};

    if (department && department !== "All Departments") {
      filter.department = department;
    }

    if (semester && semester !== "All Semesters") {
      filter.semester = Number(semester);
    }

    if (search) {
      filter.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { rollNumber: { $regex: search, $options: "i" } },
        { studentId: { $regex: search, $options: "i" } }
      ];
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET one student
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST create student
router.post("/", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update student
router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE student
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student deleted successfully"
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET dashboard statistics
router.get("/stats/overview", async (req, res) => {
  try {
    const students = await Student.find();

    const totalStudents = students.length;

    const averageCGPA = totalStudents
      ? students.reduce((sum, student) => sum + student.cgpa, 0) / totalStudents
      : 0;

    const averageAttendance = totalStudents
      ? students.reduce((sum, student) => sum + student.attendance, 0) / totalStudents
      : 0;

    const placedStudents = students.filter(
      student => student.placementStatus === "Placed"
    ).length;

    const preparingStudents = students.filter(
      student => student.placementStatus === "Preparing"
    ).length;

    const eligibleStudents = students.filter(
      student => student.placementStatus === "Eligible"
    ).length;

    const notEligibleStudents = students.filter(
      student => student.placementStatus === "Not Eligible"
    ).length;

    res.status(200).json({
      totalStudents,
      averageCGPA: Number(averageCGPA.toFixed(2)),
      averageAttendance: Number(averageAttendance.toFixed(2)),
      placedStudents,
      preparingStudents,
      eligibleStudents,
      notEligibleStudents
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
