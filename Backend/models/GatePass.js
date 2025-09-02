// const mongoose = require("mongoose");

// const gatePassSchema = new mongoose.Schema({
//   visitorName: { type: String, required: true },
//   purpose: { type: String, required: true },
//   datetime: { type: String, required: true },
//   employeeName: { type: String, required: true },
//   status: { type: String, default: "Issued" }, // ✅ Added default
//   generatedAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model("GatePass", gatePassSchema);

// models/GatePass.js
const mongoose = require("mongoose");

const gatePassSchema = new mongoose.Schema({
  visitorId: String,
  visitorName: String,
  purpose: String,
  datetime: String,
  employeeName: String,
  status: { type: String, default: "Issued" },
}, { timestamps: true });

module.exports = mongoose.model("GatePass", gatePassSchema);
