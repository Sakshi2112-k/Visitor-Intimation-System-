// // routes/visitorRoutes.js
// const express = require("express");
// const router = express.Router();
// const Visitor = require("../models/Visitor");
// const Employee = require("../models/Employee")

// // ➕ Add Visitor (POST)
// router.post("/", async (req, res) => {
//   try {
//     const { name, email, phone, purpose, employeeId, status } = req.body;

//     const visitor = new Visitor({
//       name,
//       email,
//       phone,
//       purpose,
//       employeeId,
//       status: status || "Pending", // default pending
//     });

//     await visitor.save();
//     res.status(201).json(visitor);
//   } catch (error) {
//     res.status(500).json({ message: "Error adding visitor", error });
//   }
// });

// // 📋 Get All Visitors (GET)
// router.get("/", async (req, res) => {
//   try {
//     const visitors = await Visitor.find();
//     res.json(visitors);
//   } catch (error) {
//     console.error("Error fetching visitors:", error.message); // 👈 log error
//     res
//       .status(500)
//       .json({ message: "Error fetching visitors", error: error.message });
//   }
// });

// // 📋 Get Approved Visitors (GET)
// router.get("/approved", async (req, res) => {
//   try {
//     const approvedVisitors = await Visitor.find({ status: "Approved" }).populate("employeeId");
//     res.json(approvedVisitors);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching approved visitors", error: error.message });
//   }
// });

// // visitorRoutes.js
// router.post("/gatepass/:visitorId", async (req, res) => {
//   try {
//     const { visitorId } = req.params;
//     const visitor = await Visitor.findById(visitorId);

//     if (!visitor) {
//       return res.status(404).json({ message: "Visitor not found" });
//     }

//       visitor.gatePassId = `GP-${Date.now()}`;
//     visitor.status = "Issued"; // ✅ update status in DB
//     await visitor.save();


//     res.json({ message: "Gate pass generated", visitor });
//   } catch (error) {
//     res.status(500).json({ message: "Error generating gate pass", error });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const Visitor = require("../models/Visitor");
const Employee = require("../models/Employee");
const Notification = require ("../models/Notification");

// ➕ Add Visitor (POST)
// router.post("/", async (req, res) => {
//   try {
//     const { name, purpose, status, employeeId } = req.body;

//     // Check if employee exists
//     const employee = await Employee.findById(employeeId);
//     if (!employee) {
//       return res.status(404).json({ message: "Employee not found" });
//     }

//     const visitor = new Visitor({ name, purpose, status, employeeId });
//     await visitor.save();

//     res.status(201).json(visitor);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

router.post("/", async (req, res) => {
  try {
    const { name, purpose, status, employeeId } = req.body;

    // ✅ Check if employee exists
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    // ✅ Create visitor
    const visitor = new Visitor({ name, purpose, status, employeeId });
    await visitor.save();

    // ✅ Create notification if status is not Pending
    if (["Approved", "Rejected", "Issued"].includes(status)) {
      let notifMessage = "";

      if (status === "Approved") {
        notifMessage = `Visitor ${name} has been approved to meet ${employee.name}.`;
      } else if (status === "Rejected") {
        notifMessage = `Visitor ${name} has been rejected.`;
      } else if (status === "Issued") {
        notifMessage = `Gate pass issued for visitor ${name}.`;
      }

      await Notification.create({ message: notifMessage });
    }

    res.status(201).json(visitor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// 📋 Get All Visitors (GET)
router.get("/", async (req, res) => {
  try {
    const visitors = await Visitor.find().populate("employeeId", "name email");
    res.json(visitors);
  } catch (error) {
    res.status(500).json({ message: "Error fetching visitors", error: error.message });
  }
});

// 📋 Get Approved + Issued Visitors (GET)
// Fetch Approved + Issued Visitors
// router.get("/approved", async (req, res) => {
//   try {
//     const visitors = await Visitor.find({
//       status: { $in: ["Approved", "Issued"] }
//     }).populate("employeeId");
//     res.json(visitors);
//   } catch (err) {
//     res.status(500).json({ error: "Error fetching visitors" });
//   }
// });



// 📝 Update Visitor Remarks (PUT)
router.put("/:id/remarks", async (req, res) => {
  try {
    const { remarks } = req.body;
    const updatedVisitor = await Visitor.findByIdAndUpdate(
      req.params.id,
      { remarks },
      { new: true }
    );
    if (!updatedVisitor) return res.status(404).json({ message: "Visitor not found" });

    res.json({ message: "Remarks updated", visitor: updatedVisitor });
  } catch (error) {
    res.status(500).json({ message: "Error updating remarks", error: error.message });
  }
});

// 📌 Generate Gatepass (POST)
router.post("/gatepass/:visitorId", async (req, res) => {
  try {
    const { visitorId } = req.params;
    const visitor = await Visitor.findById(visitorId).populate("employeeId", "name email");

    if (!visitor) {
      return res.status(404).json({ message: "Visitor not found" });
    }

    // ✅ Update gatepass fields
    visitor.gatePassId = `GP-${Date.now()}`;
    visitor.status = "Issued";
    visitor.gatePassIssued = true;
    visitor.gatePassGeneratedAt = new Date();

    await visitor.save();

    res.json({ message: "Gate pass generated", visitor });
  } catch (error) {
    res.status(500).json({ message: "Error generating gate pass", error: error.message });
  }
});

// ✅ Check-in Visitor
router.post("/:visitorId/checkin", async (req, res) => {
  try {
    const { visitorId } = req.params;

    const visitor = await Visitor.findById(visitorId);
    if (!visitor) return res.status(404).json({ message: "Visitor not found" });

    visitor.status = "CheckedIn";
    visitor.checkInTime = new Date();

    await visitor.save();

    res.json({ message: "Visitor checked in", visitor });
  } catch (error) {
    res.status(500).json({ message: "Error during check-in", error: error.message });
  }
});

// ✅ Check-out Visitor
router.post("/:visitorId/checkout", async (req, res) => {
  try {
    const { visitorId } = req.params;

    const visitor = await Visitor.findById(visitorId);
    if (!visitor) return res.status(404).json({ message: "Visitor not found" });

    visitor.status = "CheckedOut";
    visitor.checkOutTime = new Date();

    await visitor.save();

    res.json({ message: "Visitor checked out", visitor });
  } catch (error) {
    res.status(500).json({ message: "Error during check-out", error: error.message });
  }
});

// ✅ Get Visitor Logs (All CheckedIn/CheckedOut)
// Get all visitor logs
router.get("/logs", async (req, res) => {
  try {
    const visitors = await Visitor.find()
      .populate("employeeId", "name") // only bring employee name
      .sort({ createdAt: -1 });

    // ✅ Format response
    const formatted = visitors.map((v) => ({
      ...v._doc,
      employeeName: v.employeeId ? v.employeeId.name : "—",
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: "Error fetching visitor logs", error });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const visitor = await Visitor.findByIdAndDelete(req.params.id);
    if (!visitor) {
      return res.status(404).json({ message: "Visitor not found" });
    }
    res.json({ message: "Visitor deleted successfully" });
  } catch (error) {
    console.error("Delete visitor error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/approved", async (req, res) => {
  try {
    const visitors = await Visitor.find({
      status: { $in: ["Approved", "Issued"] },
    }).populate("employeeId", "name email");
    res.json(visitors);
  } catch (error) {
    res.status(500).json({ message: "Error fetching visitors", error: error.message });
  }
});


// Approve / Reject / Issue visitor
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body; // "Approved", "Rejected", "Issued"

    const visitor = await Visitor.findById(req.params.id).populate(
      "employeeId",
      "name email"
    );

    if (!visitor) {
      return res.status(404).json({ message: "Visitor not found" });
    }

    visitor.status = status;
    await visitor.save();

    // ✅ Auto-create notification based on status
    let notifMessage = "";
    if (status === "Approved") {
      notifMessage = `Visitor ${visitor.name} has been approved and is arriving to meet ${visitor.employeeId?.name || "the employee"}.`;
    } else if (status === "Rejected") {
      notifMessage = `Visitor ${visitor.name}'s request has been rejected.`;
    } else if (status === "Issued") {
      notifMessage = `Gate pass has been issued for visitor ${visitor.name}.`;
    }

    if (notifMessage) {
      await Notification.create({ message: notifMessage });
    }

    res.json(visitor);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating visitor status", error: error.message });
  }
});

    // ✅ Auto-create notification when Approved
    
    


// ✅ Update Visitor Status (used after print/download)


// 🗑️ Delete Visitor
router.delete("/:id", async (req, res) => {
  try {
    const visitor = await Visitor.findByIdAndDelete(req.params.id);
    if (!visitor) {
      return res.status(404).json({ message: "Visitor not found" });
    }
    res.json({ message: "Visitor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});


// Get visitor statistics
// routes/visitorRoutes.js
router.get("/stats", async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Count today's visitors
    const visitorsToday = await Visitor.countDocuments({
      createdAt: { $gte: today }
    });

    // Count by status
    const approved = await Visitor.countDocuments({ status: "Approved" });
    const rejected = await Visitor.countDocuments({ status: "Rejected" });
    const pending = await Visitor.countDocuments({ status: "Pending" });
    const issued = await Visitor.countDocuments({ status: "Issued" });

    res.json({
      today: visitorsToday,
      approved,
      rejected,
      pending,
      issued
    });
  } catch (err) {
    console.error("Error fetching stats:", err);
    res.status(500).json({ error: err.message });
  }
});
// 📌 Get visitors with optional filters
router.get("/visitors", async (req, res) => {
  try {
    const { status, today } = req.query;
    const filter = {};

    // filter by status (Approved, Rejected, Pending, Issued)
    if (status) {
      filter.status = status;
    }

    // filter today's visitors
    if (today === "true") {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);

      filter.createdAt = { $gte: startOfDay };
    }

    const visitors = await Visitor.find(filter)
  .select("name email status createdAt")
  .sort({ createdAt: -1 });


    res.json(visitors);
  } catch (err) {
    console.error("Error fetching visitors:", err);
    res.status(500).json({ error: err.message });
  }
});




module.exports = router;
