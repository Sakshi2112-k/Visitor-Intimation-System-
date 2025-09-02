// const express = require("express");
// const bcrypt = require("bcryptjs");
// const Supervisor = require("../models/Supervisor"); // adjust path if needed
// const authMiddleware = require("../middleware/authMiddleware");

// const router = express.Router();

// // ✅ Update supervisor settings
// router.put("/update-settings", authMiddleware, async (req, res) => {
//   try {
//     const { email, password, theme } = req.body;

//     // ✅ supervisor id from JWT
//     const supervisor = await Supervisor.findOne(email);
//     if (!supervisor) {  
//       return res.status(404).json({ message: "Supervisor not found" });
//     }

//     // if (name) supervisor.name = name;
//     if (password) {
//       const salt = await bcrypt.genSalt(10);
//       supervisor.password = await bcrypt.hash(password, salt);
      
//     }
//     if (theme) supervisor.theme = theme;

//     await supervisor.save();
//     res.json({ message: "Settings updated successfully" });
//   } catch (error) {
//     console.error("Update settings error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;

const express = require("express");
const bcrypt = require("bcryptjs");
const Supervisor = require("../models/Supervisor");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Update supervisor settings
router.put("/update-settings", authMiddleware, async (req, res) => {
  try {
    const { email, password, theme } = req.body;

    // ✅ supervisor id from JWT middleware
    const supervisor = await Supervisor.findById(req.user.id);
    if (!supervisor) {
      return res.status(404).json({ message: "Supervisor not found" });
    }

    // ✅ update fields if provided
    if (email) supervisor.email = email;
    if (theme) supervisor.theme = theme;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      supervisor.password = await bcrypt.hash(password, salt);
      supervisor.passwordChangedAt = new Date(); // ✅ so old tokens become invalid
    }

    await supervisor.save();

    if (password) {
      // ✅ tell frontend to logout
      return res.json({ message: "Password updated. Please log in again.", logout: true });
    }

    res.json({ message: "Settings updated successfully" });
  } catch (error) {
    console.error("Update settings error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
