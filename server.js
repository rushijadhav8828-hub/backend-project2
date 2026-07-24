const express = require("express");
const db = require("./db");

const app = express();

app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.json({
        message: "Backend API Running Successfully"
    });
});

// Get All Students
app.get("/students", (req, res) => {

    db.query("SELECT * FROM students", (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

// Get Student By ID
app.get("/students/:id", (req, res) => {

    db.query(
        "SELECT * FROM students WHERE id = ?",
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "Student Not Found"
                });
            }

            res.json(result[0]);

        }
    );

});

// Add Student
app.post("/students", (req, res) => {

    const { name, email, age, course } = req.body;

    db.query(
        "INSERT INTO students(name, email, age, course) VALUES(?, ?, ?, ?)",
        [name, email, age, course],
        (err, result) => {

            if (err) {
                return
             res.status(500).json(err);
            }

            res.json({
                message: "Student Added Successfully"
            });

        }
    );

});

// Update Student
app.put("/students/:id", (req, res) => {

    const { name, course } = req.body;

    db.query(
        "UPDATE students SET name=?, course=? WHERE id=?",
        [name, course, req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Student Updated Successfully"
            });

        }
    );

});

// Delete Student
app.delete("/students/:id", (req, res) => {

    db.query(
        "DELETE FROM students WHERE id=?",
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Student Deleted Successfully"
            });

        }
    );

});

app.listen(3000, () => {
    console.log("Server Running On http://localhost:3000");
});