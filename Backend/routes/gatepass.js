const express = require("express");
const router = express.Router();
const GatePass = require("../models/GatePass");

// ✅ Generate Gate Pass
// routes/gatepassRoutes.js
router.post("/", async (req, res) => {
  try {
    const { visitorId, visitorName, purpose, datetime, employeeName } = req.body;

    if (!visitorId || !visitorName || !purpose || !datetime || !employeeName) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const gatePass = new GatePass({
      visitorId,
      visitorName,
      purpose,
      datetime,
      employeeName,
      status: "Issued", // Always mark as issued when created
    });

    await Visitor.findByIdAndUpdate(visitorId, {
      gatePassIssued: true,
      gatePassGeneratedAt: new Date(),
    });

    res.status(201).json(gatePass);
  } catch (error) {
    res.status(500).json({ message: "Error creating gatepass", error });
  }
});

// Get all gate passes
router.get("/", async (req, res) => {
  try {
    const gatePasses = await GatePass.find().populate("visitorId");
    res.json(gatePasses);
  } catch (error) {
    res.status(500).json({ message: "Error fetching gate passes", error });
  }
});

router.get("/:visitorId", async (req, res) => {
  try {
    const gatePass = await GatePass.findOne({ visitorId: req.params.visitorId });
    if (!gatePass) return res.status(404).json({ message: "No GatePass found" });
    res.json(gatePass);
  } catch (error) {
    res.status(500).json({ message: "Error fetching gate pass", error });
  }
});


module.exports = router;
