const User = require("../models/User");
const Suspension = require("../models/Suspension");

// Suspend a student
exports.suspendStudent = async (req, res) => {
  const { studentId, reason } = req.body;
  try {
    const student = await User.findById(studentId);
    if (!student || student.role !== "student") return res.status(404).json({ message: "Student not found" });
    student.suspended = true;
    await student.save();
    await new Suspension({ student: student._id, reason }).save();
    res.json({ message: "Student suspended" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// List all students
exports.listStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};