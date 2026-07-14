const express = require("express");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");


let users = [];


app.get("/", (req, res) => {
    res.render("index");
});


app.post("/submit", (req, res) => {

    let { name, email, age } = req.body;


    if (!name || !email || !age) {
        return res.send("Please enter all details");
    }


    if (age < 18) {
        return res.send("Age should be above 18");
    }


    users.push({
        name,
        email,
        age
    });


    console.log(users);


    res.send("Form submitted successfully");

});


app.listen(3000, () => {

    console.log("Server running on port 3000");

});