const mongoose = require("mongoose");

const supervisorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  theme: { type: String, default: "light" },   // NEW
  resetToken: String,
  resetTokenExpiry: Date,
});


  

module.exports = mongoose.model("Supervisor", supervisorSchema);
