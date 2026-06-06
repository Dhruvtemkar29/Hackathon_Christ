const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Backend Running"
  });
});

const PORT = process.env.PORT || 5000;

// Test database connection
app.get("/api/test-db", (req, res) => {
  const db = require("./config/db");
  
  db.query("SELECT 1 as result", (err, results) => {
    if (err) {
      res.status(500).json({ 
        success: false, 
        error: err.message 
      });
    } else {
      res.json({ 
        success: true, 
        message: "Database connected!", 
        data: results 
      });
    }
  });
});

// Test getting all tables/items (add this later)
app.get("/api/items", (req, res) => {
  const db = require("./config/db");
  
  db.query("SELECT * FROM items", (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(results);
    }
  });
});

// Get all items
app.get("/api/items", (req, res) => {
  const db = require("./config/db");
  
  db.query("SELECT * FROM items ORDER BY id DESC", (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(results);
    }
  });
});

// Create new item
app.post("/api/items", (req, res) => {
  const db = require("./config/db");
  const { title, description } = req.body;
  
  db.query(
    "INSERT INTO items (title, description) VALUES (?, ?)",
    [title, description || null],
    (err, result) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ 
          id: result.insertId, 
          title, 
          description 
        });
      }
    }
  );
});

// Delete item
app.delete("/api/items/:id", (req, res) => {
  const db = require("./config/db");
  
  db.query("DELETE FROM items WHERE id = ?", [req.params.id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ message: "Deleted successfully" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});