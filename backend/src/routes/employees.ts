import { Router } from "express";
import pool from "../config/db";

const router = Router();

// Get all employees
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM employees");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch employees" });
  }
});

// Add a new employee
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, role, hire_date, is_active } = req.body;

    const [result]: any = await pool.query(
      `INSERT INTO employees (name, email, phone, role, hire_date, is_active)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email, phone, role, hire_date, is_active]
    );

    res.json({
      id: result.insertId,
      name,
      email,
      phone,
      role,
      hire_date,
      is_active,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to add employee" });
  }
});

// Update an employee
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, role, hire_date, is_active } = req.body;

    await pool.query(
      `UPDATE employees 
       SET name=?, email=?, phone=?, role=?, hire_date=?, is_active=? 
       WHERE id=?`,
      [name, email, phone, role, hire_date, is_active, id]
    );

    res.json({ message: "Employee updated" });
  } catch (err) {
    res.status(500).json({ error: "Failed to update employee" });
  }
});

// Delete an employee
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM employees WHERE id = ?", [id]);
    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete employee" });
  }
});

export default router;
