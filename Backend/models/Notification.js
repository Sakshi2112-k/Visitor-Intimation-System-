const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },
    visitor: { type: mongoose.Schema.Types.ObjectId, ref: "Visitor" },
    message: String,
    type: { type: String, enum: ["approval", "rejection", "arrival"], default: "approval" },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
