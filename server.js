const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",  // Your MySQL password
  database: "students_db",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected!");
});

// GET all students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) return res.json({ error: err });
    return res.json(result);
  });
});

// INSERT student
app.post("/students", (req, res) => {
  const { name, email, age, course } = req.body;
  db.query(
    "INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)",
    [name, email, age, course],
    (err, result) => {
      if (err) return res.json(err);
      return res.json({ message: "Student Added!" });
    }
  );
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  db.query(
    "DELETE FROM students WHERE id = ?",
    req.params.id,
    (err, result) => {
      if (err) return res.json(err);
      return res.json({ message: "Deleted!" });
    }
  );
});

// UPDATE student
app.put("/students/:id", (req, res) => {
  const { name, email, age, course } = req.body;
  db.query(
    "UPDATE students SET name = ?, email = ?, age = ?, course = ? WHERE id = ?",
    [name, email, age, course, req.params.id],
    (err) => {
      if (err) return res.json(err);
      return res.json({ message: "Updated!" });
    }
  );
});

// Start server
app.listen(8080, () => {
  console.log("Server running on port 8080");
});
