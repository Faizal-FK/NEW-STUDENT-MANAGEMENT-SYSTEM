const API = "https://new-student-management-system.onrender.com";

// Load students on page load
window.onload = getStudents;

function addStudent() {
    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
    .then(() => {
        getStudents();
    });
}

function getStudents() {
    fetch(API)
    .then(res => res.json())
    .then(data => {
        let table = "";
        data.forEach(s => {
            table += `
                <tr>
                    <td>${s.id}</td>
                    <td>${s.name}</td>
                    <td>${s.email}</td>
                    <td>${s.course}</td>
                    <td>
                        <button onclick="deleteStudent(${s.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
        document.getElementById("studentTable").innerHTML = table;
    });
}

function deleteStudent(id) {
    fetch(API + "/" + id, {
        method: "DELETE"
    })
    .then(() => getStudents());
}