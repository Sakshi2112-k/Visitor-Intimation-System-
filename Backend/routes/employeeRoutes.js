const express = require("express");
const Employee = require("../models/Employee");
const Visitor = require("../models/Visitor");

const router = express.Router();

// ➕ Add new employee
router.post("/", async (req, res) => {
  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 📌 Get all employees with visitor count
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find();

    // Count visitors for each employee
    const employeesWithCount = await Promise.all(
      employees.map(async (emp) => {
        const visitorCount = await Visitor.countDocuments({ employeeId: emp._id });
        return {
          id: emp._id,
          name: emp.name,
          department: emp.department,
          totalVisitors: visitorCount,
        };
      })
    );

    res.json(employeesWithCount);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
