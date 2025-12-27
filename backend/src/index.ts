import express from "express";
import cors from "cors";
import pool from "./config/db";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ===================== PRODUCTS ===================== //

// Get all products
app.get("/api/products", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM products");
  res.json(rows);
});

// Add product
app.post("/api/products", async (req, res) => {
  const { name, price, quantity } = req.body;
  await pool.query(
    "INSERT INTO products (name, price, quantity) VALUES (?, ?, ?)",
    [name, price, quantity]
  );
  res.status(201).json({ message: "Product added" });
});

// Update product
app.put("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  const { name, price, quantity } = req.body;
  await pool.query(
    "UPDATE products SET name=?, price=?, quantity=? WHERE id=?",
    [name, price, quantity, id]
  );
  res.json({ message: "Product updated" });
});

// Delete product
app.delete("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM products WHERE id=?", [id]);
  res.json({ message: "Product deleted" });
});

// ===================== EMPLOYEES ===================== //

// Get all employees
app.get("/api/employees", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM employees");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch employees" });
  }
});

// Add employee
app.post("/api/employees", async (req, res) => {
  const { name, email, phone, role, hire_date, is_active } = req.body;
  const [result]: any = await pool.query(
    "INSERT INTO employees (name, email, phone, role, hire_date, is_active) VALUES (?, ?, ?, ?, ?, ?)",
    [name, email, phone, role, hire_date, is_active]
  );
  res.status(201).json({
    id: result.insertId,
    name,
    email,
    phone,
    role,
    hire_date,
    is_active,
  });
});

// Update employee
app.put("/api/employees/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, role, hire_date, is_active } = req.body;
  await pool.query(
    "UPDATE employees SET name=?, email=?, phone=?, role=?, hire_date=?, is_active=? WHERE id=?",
    [name, email, phone, role, hire_date, is_active, id]
  );
  res.json({ message: "Employee updated" });
});

// Delete employee
app.delete("/api/employees/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM employees WHERE id=?", [id]);
  res.json({ message: "Employee deleted" });
});

// Get all sales
app.get("/api/sales", async (req, res) => {
  try {
    const [sales] = await pool.query(`
  SELECT 
    s.id,
    s.customer_id AS customerId,
    s.employee_id AS employeeId,
    s.total_amount AS total,
    s.sale_date AS date
  FROM sales s
  ORDER BY s.sale_date DESC
`);

    res.json(sales);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch sales" });
  }
});

// Add a new sale
app.post("/api/sales", async (req, res) => {
  const { employeeId, customerId, items } = req.body;
  try {
    let total_amount = 0;

    // Calculate total and check stock
    for (const item of items) {
      const [[product]]: any = await pool.query(
        "SELECT price, quantity FROM products WHERE id=?",
        [item.productId] // match frontend
      );

      if (!product) return res.status(404).json({ error: "Product not found" });
      if (product.quantity < item.quantity)
        return res.status(400).json({ error: "Insufficient stock" });

      total_amount += product.price * item.quantity;
    }

    // Insert into sales table
    const [saleResult]: any = await pool.query(
      "INSERT INTO sales (employee_id, customer_id, total_amount, sale_date) VALUES (?, ?, ?, NOW())",
      [employeeId, customerId, total_amount]
    );

    const sale_id = saleResult.insertId;

    // Insert sale items & update stock
    for (const item of items) {
      const [[product]]: any = await pool.query(
        "SELECT price, quantity FROM products WHERE id=?",
        [item.productId]
      );

      await pool.query(
        "INSERT INTO sale_items (sale_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
        [sale_id, item.productId, item.quantity, product.price]
      );

      await pool.query("UPDATE products SET quantity=? WHERE id=?", [
        product.quantity - item.quantity,
        item.productId,
      ]);
    }

    res.status(201).json({ message: "Sale completed", sale_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to record sale" });
  }
});

// ===================== CUSTOMERS ===================== //

app.get("/api/customers", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM customers");
  res.json(rows);
});

app.post("/api/customers", async (req, res) => {
  try {
    const registrationDate =
      req.body.registrationDate || new Date().toISOString().split("T")[0];
    const totalPurchases = req.body.totalPurchases || 0;
    const { name, email, phone, address } = req.body;
    const [result]: any = await pool.query(
      "INSERT INTO customers (name, email, phone, address, registrationDate, totalPurchases) VALUES (?, ?, ?, ?, ?, ?)",
      [name, email, phone, address, registrationDate, totalPurchases || 0]
    );

    const [customer] = await pool.query("SELECT * FROM customers WHERE id=?", [
      result.insertId,
    ]);
    res.status(201).json(customer[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add customer" });
  }
});

app.put("/api/customers/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, address, registrationDate, totalPurchases } =
      req.body;
    await pool.query(
      "UPDATE customers SET name=?, email=?, phone=?, address=?, registrationDate=?, totalPurchases=? WHERE id=?",
      [name, email, phone, address, registrationDate, totalPurchases || 0, id]
    );

    const [customer] = await pool.query("SELECT * FROM customers WHERE id=?", [
      id,
    ]);
    res.json(customer[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update customer" });
  }
});

app.delete("/api/customers/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM customers WHERE id=?", [id]);
    res.sendStatus(204);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete customer" });
  }
});

// ===================== START SERVER ===================== //

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
