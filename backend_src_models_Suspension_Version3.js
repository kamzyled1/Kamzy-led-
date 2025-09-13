const mongoose = require("mongoose");
const suspensionSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  reason: String,
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model("Suspension", suspensionSchema);