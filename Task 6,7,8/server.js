let cacheQuote = null;
const axios = require("axios");
const express = require("express");
const bodyParser = require("body-parser");
const session = require("express-session");
const db = require("./db");

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log("--------------------------------");
    console.log("Time:", new Date().toLocaleString());
    console.log("Method:", req.method);
    console.log("URL:", req.url);
    console.log("--------------------------------");

    next();
});

app.use(
  session({
    secret: "collegeportal",
    resave: false,
    saveUninitialized: true
  })
);

function checkLogin(req, res, next) {

    if (req.session.user) {
        next();
    } else {
        res.redirect("/login");
    }

}

// Home Page
app.get("/", (req, res) => {
  res.render("index");
});
// Open Register Page
app.get("/register", (req, res) => {
    res.render("register");
});

// Save User
app.post("/register", (req, res) => {

    const { name, email, password, role,usn,department,semester} = req.body;

    const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, password, role], (err, result) => {

        if (err) {
            console.log("Full Error:", err);
            return res.send("Registration Failed");
            
        }

        req.session.user = {name,
        email,
        role,
        usn,
        department,
        semester
        };

 res.redirect("/dashboard"); 
    });

});
// Dashboard
app.get("/dashboard", checkLogin, (req, res) => {

    if (!req.session.user) {
        return res.redirect("/login");
    }

    res.render("dashboard", {
        user: req.session.user
    });

});

// Logout
app.get("/logout", (req, res) => {

    req.session.destroy();

    res.redirect("/login");

});

app.get("/assignments", checkLogin, (req, res) => {

    if (!req.session.user) {
        return res.redirect("/login");
    }

    res.render("assignments", {
        user: req.session.user
    });

});

app.get("/attendance", checkLogin, (req, res) => {
    if (!req.session.user) return res.redirect("/login");
    res.render("attendance", { user: req.session.user });
});

app.get("/results",  checkLogin,(req, res) => {
    if (!req.session.user) return res.redirect("/login");
    res.render("results", { user: req.session.user });
});

app.get("/profile", checkLogin,(req, res) => {
    if (!req.session.user) return res.redirect("/login");
    res.render("profile", { user: req.session.user });
});

app.get("/quote",(req,res)=>{

    if(cacheQuote){

        console.log("Quote from cache");

        return res.json(cacheQuote);

    }

    cacheQuote={

        content:"Believe in yourself and all that you are.",

        author:"Christian Larson"

    };

    console.log("Quote stored in cache");

    res.json(cacheQuote);

});

setInterval(()=>{

    console.log("Background task running...");

},10000);

app.use((err,req,res,next)=>{

    console.log(err.stack);

    res.status(500).send("Something went wrong!");

});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
// Open Login Page
app.get("/login", (req, res) => {
    res.render("login");
});

// Check Login
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email=? AND password=?";

    db.query(sql, [email, password], (err, result) => {

        if (err) {
            console.log(err);
            return res.send("Database Error");
        }

        if (result.length > 0) {

            req.session.user = result[0];

        
            res.redirect("/dashboard");
                
        } 
        else {

            res.send("Invalid Email or Password");

        }

    });

});