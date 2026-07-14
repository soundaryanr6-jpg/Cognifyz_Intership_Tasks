const express = require("express");

const app = express();

const PORT = 3000;

// Store submitted data temporarily
let users = [];

// Middleware
app.use(express.urlencoded({ extended: true }));

// Set EJS
app.set("view engine", "ejs");

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// Form Submission
app.post("/submit", (req, res) => {
    console.log("Form Submitted");
    console.log(req.body);

    res.send("Form submitted successfully!");
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});