const express = require("express");
const router = express.Router();
const Alert = require("../models/Alert");

// 🔹 Get all alerts
router.get("/alerts", async (req, res) => {
  try {
    const alerts = await Alert.find().sort({ createdAt: -1 });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🔹 Create new alert (Admin will use this)
router.post("/alerts", async (req, res) => {
  try {
    const { title, message, type } = req.body;
    const newAlert = new Alert({ title, message, type });
    await newAlert.save();
    res.status(201).json(newAlert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
