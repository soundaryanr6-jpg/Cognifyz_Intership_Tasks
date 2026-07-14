const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Root@1234", // Change if your MySQL password is different
    database: "college_academic_portal",
    port: 3306
});

db.connect((err) => {
    if (err) {
        console.error("❌ MySQL Connection Failed:", err);
    } else {
        console.log("✅ MySQL Connected Successfully!");
    }
});

module.exports = db;