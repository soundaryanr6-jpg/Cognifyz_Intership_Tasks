const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Temporary storage
let students = [];

// Home Page
app.get("/", (req, res) => {
    res.render("index", {
        success: false,
        message: "",
        students
    });
});

// Registration
app.post("/register", (req, res) => {

    const {
        fullname,
        email,
        phone,
        age,
        password,
        confirmPassword,
        about
    } = req.body;

    // Validation
    if (
        !fullname ||
        !email ||
        !phone ||
        !age ||
        !password ||
        !confirmPassword ||
        !about
    ) {
        return res.render("index", {
            success: false,
            message: "Please fill all the fields.",
            students
        });
    }

    if (password !== confirmPassword) {
        return res.render("index", {
            success: false,
            message: "Passwords do not match.",
            students
        });
    }

    students.push({
        fullname,
        email,
        phone,
        age,
        about
    });

    res.render("index", {
        success: true,
        message: "Registration Successful!",
        students
    });
});

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});