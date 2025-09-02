const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// ✅ Load Models
require("./models/Visitor");

// ✅ Initialize Express App
const app = express();

// ✅ Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000", credentials: true }));

// ✅ Import Routes
const supervisorRoutes = require("./routes/supervisorRoutes");
const alertRoutes = require("./routes/alertRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const gatepass = require("./routes/gatepass");
const visitorRoutes = require("./routes/visitorRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

// ✅ Use Routes
app.use("/supervisor", supervisorRoutes);
app.use("/api", alertRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/gatepass", gatepass);
app.use("/api/visitors", visitorRoutes);
app.use("/api/employees", employeeRoutes);
// app.use("/api/users", supervisorRoutes);

// ✅ Database Connection (Only Once)
mongoose
  .connect("mongodb://localhost:27017/visitor_system", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB connected");

    // ✅ Start Server (Only Once)
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
