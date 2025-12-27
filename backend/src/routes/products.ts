import { Router } from "express";
import pool from "../config/db";

const router = Router();

// Get all products
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM products");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Add a new product
router.post("/", async (req, res) => {
  try {
    const {
      name,
      price,
      quantity,
      sold,
      description,
      category,
      expiry_date,
      manufacturer,
      batch_number,
      min_stock_level,
    } = req.body;

    const [result]: any = await pool.query(
      `INSERT INTO products 
      (name, price, quantity, sold, description, category, expiry_date, manufacturer, batch_number, min_stock_level)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        price,
        quantity,
        sold,
        description,
        category,
        expiry_date,
        manufacturer,
        batch_number,
        min_stock_level,
      ]
    );

    res.json({
      id: result.insertId,
      name,
      price,
      quantity,
      sold,
      description,
      category,
      expiry_date,
      manufacturer,
      batch_number,
      min_stock_level,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to add product" });
  }
});

// Update a product
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      price,
      quantity,
      sold,
      description,
      category,
      expiry_date,
      manufacturer,
      batch_number,
      min_stock_level,
    } = req.body;

    await pool.query(
      `UPDATE products SET 
        name=?, price=?, quantity=?, sold=?, description=?, category=?, expiry_date=?, manufacturer=?, batch_number=?, min_stock_level=?
      WHERE id=?`,
      [
        name,
        price,
        quantity,
        sold,
        description,
        category,
        expiry_date,
        manufacturer,
        batch_number,
        min_stock_level,
        id,
      ]
    );

    res.json({ message: "Product updated" });
  } catch (err) {
    res.status(500).json({ error: "Failed to update product" });
  }
});

// Delete a product
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM products WHERE id = ?", [id]);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete product" });
  }
});

export default router;
