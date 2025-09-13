const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["principal", "student", "parent", "teacher", "gateman"], required: true },
  suspended: { type: Boolean, default: false }
});
module.exports = mongoose.model("User", userSchema);