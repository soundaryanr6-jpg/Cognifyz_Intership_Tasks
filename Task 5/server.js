const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

let students = [];

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// GET All Students
app.get("/api/students", (req, res) => {
    res.json(students);
});

// CREATE Student
app.post("/api/students", (req, res) => {

    const { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            message: "Please fill all fields."
        });
    }

    const student = {
        id: Date.now(),
        name,
        email,
        course
    };

    students.push(student);

    res.status(201).json({
        message: "Student Added Successfully",
        student
    });

});

// UPDATE Student
app.put("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    student.name = req.body.name;
    student.email = req.body.email;
    student.course = req.body.course;

    res.json({
        message: "Student Updated Successfully"
    });

});

// DELETE Student
app.delete("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student Deleted Successfully"
    });

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});