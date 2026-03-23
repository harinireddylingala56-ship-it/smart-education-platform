const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* MYSQL CONNECTION */

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "student_platform"
});

db.connect((err) => {
    if (err) {
        console.log("❌ Database connection failed");
        console.log(err);
        return;
    }
    console.log("✅ MySQL Connected...");
});

/* ADD STUDENT */

app.post("/addStudent", (req, res) => {

    const { name, year, branch } = req.body;

    const sql = "INSERT INTO students (name, year, branch) VALUES (?, ?, ?)";

    db.query(sql, [name, year, branch], (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).send("Database Error");
        } else {
            res.send("Student Added Successfully");
        }

    });

});

/* GET ALL DOUBTS (ONLY ONE) */

app.get("/getAllDoubts", (req, res) => {

    console.log("API HIT ✅");   // 👈 ADD THIS

    const sql = "SELECT * FROM doubts";

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).send("Error fetching doubts");
        } else {
            console.log(result);  // 👈 ADD THIS
            res.json(result);
        }

    });

});

/* ADD DOUBT */

app.post("/addDoubt", (req, res) => {

    const { name, doubt } = req.body;

    const sql = "INSERT INTO doubts (name, doubt) VALUES (?, ?)";

    db.query(sql, [name, doubt], (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).send("Error saving doubt");
        } else {
            res.send("Doubt saved");
        }

    });

});

/* GET DOUBTS BY STUDENT */

app.get("/getDoubts/:name", (req, res) => {

    const name = req.params.name;

    const sql = "SELECT * FROM doubts WHERE name = ?";

    db.query(sql, [name], (err, result) => {

        if (err) {
            console.log(err);
        } else {
            res.json(result);
        }

    });

});

/* REPLY TO DOUBT */

app.post('/replyDoubt', (req, res) => {

    const { id, reply } = req.body;

    const sql = "UPDATE doubts SET reply = ? WHERE id = ?";

    db.query(sql, [reply, id], (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).send("Reply failed");
        } else {
            res.send("Reply saved");
        }

    });

});

/* SERVER */

app.listen(3000, () => {
    console.log("Server running on port 3000");
});