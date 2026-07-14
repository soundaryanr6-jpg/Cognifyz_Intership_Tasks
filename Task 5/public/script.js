let editId = null;

// Load Students
async function loadStudents() {

    const response = await fetch("/api/students");
    const students = await response.json();

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `

        <tr>

            <td>${student.name}</td>

            <td>${student.email}</td>

            <td>${student.course}</td>

            <td>

                <button
                class="btn btn-warning btn-sm"
                onclick="editStudent(${student.id})">

                ✏️ Edit

                </button>

                <button
                class="deleteBtn"
                onclick="deleteStudent(${student.id})">

                🗑 Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// Add or Update Student
async function addStudent() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value.trim();

    if (name === "" || email === "" || course === "") {

        alert("Please fill all fields.");

        return;

    }

    if (editId === null) {

        await fetch("/api/students", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                course
            })

        });

    } else {

        await fetch(`/api/students/${editId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                course
            })

        });

        editId = null;

        document.getElementById("addBtn").innerHTML =
        "➕ Add Student";

    }

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("course").value = "";

    loadStudents();

}

// Edit Student
async function editStudent(id) {

    const response = await fetch("/api/students");

    const students = await response.json();

    const student = students.find(s => s.id === id);

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;

    editId = id;

    document.getElementById("addBtn").innerHTML =
    "💾 Update Student";

}

// Delete Student
async function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {

        return;

    }

    await fetch(`/api/students/${id}`, {

        method: "DELETE"

    });

    loadStudents();

}

// Load Students when page opens
loadStudents();