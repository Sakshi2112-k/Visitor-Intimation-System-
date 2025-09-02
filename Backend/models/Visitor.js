// const mongoose = require("mongoose");

// const visitorSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true,
//   },
//   email: String,
//   phone: String,
//   purpose: String,
//   employeeId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Employee",
//   },
//   status: {
//     type: String,
//     enum: ["Pending", "Approved", "Rejected", "CheckedIn", "CheckedOut", "Issued"],
//     default: "Pending",
//   },
//   checkInTime: Date,
//   checkOutTime: Date,
//   remarks: {
//     type: String,
//     default: "",
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
 
//    gatePassIssued: {
//   type: Boolean,
//   default: false,
// },
// gatePassGeneratedAt: {
//   type: Date,
// },


// });

// module.exports = mongoose.model("Visitor", visitorSchema);

const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  purpose: String,
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required:true,
  },
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected", "CheckedIn", "CheckedOut", "Issued"],
    default: "Pending",
  },
  

  // ✅ Gatepass tracking
  gatePassIssued: { type: Boolean, default: false },
  gatePassId: { type: String }, 
  gatePassGeneratedAt: { type: Date },

  createdAt: { type: Date, default: Date.now },},
{ timestamps: true });

module.exports = mongoose.model("Visitor", visitorSchema);
