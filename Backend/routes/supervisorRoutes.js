// // const express = require("express");
// // const router = express.Router();
// // const bcrypt = require("bcryptjs");
// // const jwt = require("jsonwebtoken");
// // const Supervisor = require("../models/Supervisor");
// // //const sendEmail = require("../utils/sendEmail");
// // const crypto = require('crypto');
// // const nodemailer = require('nodemailer');
// // const authMiddleware = require("../middleware/authMiddleware");
// // const Visitor = require("../models/Visitor");
// // const GatePass = require("../models/GatePass");


// // // 🔐 Register Supervisor
// // router.post("/register", async (req, res) => {
// //   try {
// //     const { name, email, password, department } = req.body;
// //     const existing = await Supervisor.findOne({ email });
// //     if (existing) return res.status(400).json({ message: "Email already in use" });

// //     const hashedPassword = await bcrypt.hash(password, 10);
// //     const supervisor = new Supervisor({ name, email, password: hashedPassword, department });
// //     await supervisor.save();

// //     res.status(201).json({ message: "Supervisor registered successfully" });
// //   } catch (err) {
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // // 🔐 Login Supervisor
// // router.post("/login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;
// //     const supervisor = await Supervisor.findOne({ email });
// //     if (!supervisor) return res.status(404).json({ message: "User not found" });

// //     const isMatch = await bcrypt.compare(password, supervisor.password);
// //     if (!isMatch) return res.status(400).json({ message: "Invalid password" });

// //     const token = jwt.sign({ id: supervisor._id, role: "supervisor" }, "your_secret_key", { expiresIn: "1d" });
// //     res.json({ token, supervisor });
// //   } catch (err) {
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // router.post('/forgot-password', async (req, res) => {
// //   const { email } = req.body;

// //   try {
// //     const supervisor = await Supervisor.findOne({ email });
// //     if (!supervisor) return res.status(404).json({ message: "Supervisor not found" });

// //     const token = crypto.randomBytes(20).toString('hex');
// //     const expiry = Date.now() + 15 * 60 * 1000; // 15 mins

// //     supervisor.resetToken = token;
// //     supervisor.resetTokenExpiry = expiry;
// //     await supervisor.save();

// //     // Send mail
// //     const transporter = nodemailer.createTransport({
// //       service: 'Gmail',
// //       auth: {
// //         user: 'yourgmail@gmail.com',
// //         pass: 'your_gmail_app_password'
// //       }
// //     });

// //     const mailOptions = {
// //       from: 'Visitor Intimation <yourgmail@gmail.com>',
// //       to: supervisor.email,
// //       subject: 'Supervisor Password Reset',
// //       text: `You requested a password reset.\n\nReset Code: ${token}\n\nThis code is valid for 15 minutes.`
// //     };

// //     await transporter.sendMail(mailOptions);

// //     res.json({ message: "Reset code sent to email" });

// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // router.post('/reset-password', async (req, res) => {
// //   const { email, token, newPassword } = req.body;

// //   try {
// //     const supervisor = await Supervisor.findOne({ email, resetToken: token });

// //     if (!supervisor) return res.status(400).json({ message: "Invalid token or email" });
// //     if (supervisor.resetTokenExpiry < Date.now()) {
// //       return res.status(400).json({ message: "Token expired" });
// //     }

// //     const salt = await bcrypt.genSalt(10);
// //     supervisor.password = await bcrypt.hash(newPassword, salt);
// //     supervisor.resetToken = undefined;
// //     supervisor.resetTokenExpiry = undefined;
// //     await supervisor.save();

// //     res.json({ message: "Password updated successfully" });

// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // router.get("/me", authMiddleware, async (req, res) => {
// //   try {
// //     const supervisor = await Supervisor.findById(req.user.id).select("-password");
// //     res.json(supervisor);
// //   } catch (err) {
// //     res.status(500).json({ error: "Server error" });
// //   }
// // });

// // // PUT: Update Supervisor Profile
// // router.put('/update-profile/:id', async (req, res) => {
// //   try {
// //     const { name, department } = req.body;

// //     const supervisor = await Supervisor.findByIdAndUpdate(
// //       req.params.id,
// //       { name, department },
// //       { new: true }
// //     );

// //     if (!supervisor) {
// //       return res.status(404).json({ message: 'Supervisor not found' });
// //     }

// //     res.json({ message: 'Profile updated successfully', supervisor });
// //   } catch (error) {
// //     console.error('Update Profile Error:', error);
// //     res.status(500).json({ message: 'Server error' });
// //   }
// // });


// // // PUT: Change Supervisor Password
// // router.put('/change-password/:id', async (req, res) => {
// //   try {
// //     const { currentPassword, newPassword } = req.body;

// //     const supervisor = await Supervisor.findById(req.params.id);
// //     if (!supervisor) {
// //       return res.status(404).json({ message: 'Supervisor not found' });
// //     }

// //     const isMatch = await bcrypt.compare(currentPassword, supervisor.password);
// //     if (!isMatch) {
// //       return res.status(400).json({ message: 'Current password is incorrect' });
// //     }

// //     const hashedPassword = await bcrypt.hash(newPassword, 10);
// //     supervisor.password = hashedPassword;
// //     await supervisor.save();

// //     res.json({ message: 'Password changed successfully' });
// //   } catch (error) {
// //     console.error('Change Password Error:', error);
// //     res.status(500).json({ message: 'Server error' });
// //   }
// // });




// // router.post("/", async (req, res) => {
// //   try {
// //     const { visitorId, visitorName, purpose, datetime, employeeName } = req.body;

// //     const gatepass = new GatePass({
// //       visitorId,
// //       visitorName,
// //       purpose,
// //       datetime,
// //       employeeName,
// //     });

// //     await gatepass.save();
// //     res.status(201).json({ message: "Gate Pass generated and saved", gatepass });
// //   } catch (error) {
// //     console.error("Error saving gatepass:", error);
// //     res.status(500).json({ error: "Failed to save gate pass" });
// //   }
// // });





// // module.exports = router;

// const express = require("express");
// const router = express.Router();
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const Supervisor = require("../models/Supervisor");
// const authMiddleware = require("../middleware/authMiddleware");
// const crypto = require("crypto");
// const nodemailer = require("nodemailer");

// // ✅ Register Supervisor
// router.post("/register", async (req, res) => {
//   try {
//     const { name, email, password, department } = req.body;
//     const existing = await Supervisor.findOne({ email });
//     if (existing) return res.status(400).json({ message: "Email already in use" });

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const supervisor = new Supervisor({ name, email, password: hashedPassword, department, theme: "light" });
//     await supervisor.save();

//     res.status(201).json({ message: "Supervisor registered successfully" });
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ✅ Login Supervisor
// // router.post("/login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;
// //     const supervisor = await Supervisor.findOne({ email });
// //     if (!supervisor) return res.status(404).json({ message: "User not found" });

// //     const isMatch = await bcrypt.compare(password, supervisor.password);
// //     if (!isMatch) return res.status(400).json({ message: "Invalid password" });

// //     const token = jwt.sign({ id: supervisor._id, role: "supervisor" }, "your_secret_key", { expiresIn: "1d" });
// //     res.json({ token, supervisor });
// //   } catch (err) {
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // 1️⃣ Find supervisor
//     const supervisor = await Supervisor.findOne({ email });
//     if (!supervisor) return res.status(404).json({ message: "User not found" });

//     // 2️⃣ Compare password
//     const isMatch = await bcrypt.compare(password, supervisor.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid password" });

//     // 3️⃣ Generate JWT token
//     const token = jwt.sign(
//       { id: supervisor._id, role: "supervisor" },
//       process.env.JWT_SECRET, // Must match authMiddleware
//       { expiresIn: "1d" }
//     );

//     // 4️⃣ Send response with token and supervisor data
//     res.json({
//       message: "Login successful ✅",
//       token,
//       supervisor: {
//         id: supervisor._id,
//         name: supervisor.name,
//         email: supervisor.email,
//         department: supervisor.department,
//         theme: supervisor.theme,
//       },
//     });

//   } catch (err) {
//     console.error("Login error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });


// // ✅ Get Supervisor Profile
// router.get("/me", authMiddleware, async (req, res) => {
//   try {
//     const supervisor = await Supervisor.findById(req.user.id).select("-password");
//     res.json(supervisor);
//   } catch (err) {
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ✅ Update Profile (username, department, theme)
// router.put("/update", authMiddleware, async (req, res) => {
//   try {
//     const { name, department, theme } = req.body;
//     const supervisor = await Supervisor.findByIdAndUpdate(
//       req.user.id,
//       { name, department, theme },
//       { new: true }
//     ).select("-password");

//     res.json({ message: "Profile updated successfully", supervisor });
//   } catch (err) {
//     res.status(500).json({ error: "Update failed" });
//   }
// });

// // ✅ Change Password
// router.put("/change-password", authMiddleware, async (req, res) => {
//   try {
//     const { currentPassword, newPassword } = req.body;
//     const supervisor = await Supervisor.findById(req.user.id);

//     const isMatch = await bcrypt.compare(currentPassword, supervisor.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Current password is incorrect" });
//     }

//     supervisor.password = await bcrypt.hash(newPassword, 10);
//     await supervisor.save();

//     res.json({ message: "Password changed successfully" });
//   } catch (err) {
//     res.status(500).json({ error: "Password change failed" });
//   }
// });



// module.exports = router;

const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Supervisor = require("../models/Supervisor");
const authMiddleware = require("../middleware/authMiddleware");
const sendEmail = require("../utils/sendEmail");
const crypto = require("crypto");

// GET current supervisor profile
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const supervisor = await Supervisor.findById(req.user.id).select("-password");
    res.json(supervisor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// update supervisor settings
router.put("/update-settings", authMiddleware, async (req, res) => {
  try {
    const { email, password, theme } = req.body;
    const updateData = {};

    if (email) updateData.email = email;
    if (theme) updateData.theme = theme;

    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateData.password = hashedPassword;
    }

    const updatedSupervisor = await Supervisor.findByIdAndUpdate(
      req.user.id,      // comes from authMiddleware
      updateData,
      { new: true }
    );

    if (!updatedSupervisor) {
      return res.status(404).json({ message: "Supervisor not found" });
    }

    res.json({ message: "Settings updated successfully", supervisor: updatedSupervisor });
  } catch (err) {
    console.error("Update settings error:", err);
    res.status(500).json({ message: "Failed to update settings" });
  }
});


// Login Supervisor
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // check if supervisor exists
    const supervisor = await Supervisor.findOne({ email });
    if (!supervisor) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // check password
    const isMatch = await bcrypt.compare(password, supervisor.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // ✅ generate token with supervisor id
    const token = jwt.sign(
      { id: supervisor._id }, // 👈 must be "id"
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      token,
      supervisor: {
        id: supervisor._id,
        name: supervisor.name,
        email: supervisor.email,
        theme: supervisor.theme,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


router.post("/register", async (req, res) => {
  try {
    const { name, email, password, theme } = req.body;

    // check if email already exists
    const existingSupervisor = await Supervisor.findOne({ email });
    if (existingSupervisor) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create new supervisor
    const newSupervisor = new Supervisor({
      name,
      email,
      password: hashedPassword,
      theme: theme || "light", // default theme
    });

    await newSupervisor.save();

    // generate token
    const token = jwt.sign(
      { id: newSupervisor._id }, // must be "id"
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(201).json({
      token,
      supervisor: {
        id: newSupervisor._id,
        name: newSupervisor.name,
        email: newSupervisor.email,
        theme: newSupervisor.theme,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Reset password
router.post("/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const supervisor = await Supervisor.findOne({ email });
    if (!supervisor) {
      return res.status(404).json({ message: "Supervisor not found" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    supervisor.password = hashedPassword;
    await supervisor.save();

    res.status(200).json({ message: "Password reset successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;