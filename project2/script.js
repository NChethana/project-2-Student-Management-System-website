//admin loging
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "123") {
        localStorage.setItem("loggedIn", "true");
        window.location = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid Login";
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
}

//    ADD STUDENT

function addStudent() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let grade = document.getElementById("grade").value;

    if (!name || !age || !grade) {
        alert("Please fill all fields");
        return;
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push({ name, age, grade });
    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("msg").innerText = "Student Added Successfully!";
}


//   VIEW + DELETE + EDIT

document.addEventListener("DOMContentLoaded", loadStudents);

function loadStudents() {
    let table = document.querySelector("#studentTable tbody");
    if (!table) return;

    let students = JSON.parse(localStorage.getItem("students")) || [];

    table.innerHTML = "";

    students.forEach((s, i) => {
        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.age}</td>
            <td>${s.grade}</td>
            <td>
                <button onclick="editStudent(${i})">Edit</button>
                <button onclick="deleteStudent(${i})">Delete</button>
            </td>
        </tr>`;
    });
}

function deleteStudent(index) {
    let students = JSON.parse(localStorage.getItem("students"));
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    loadStudents();
}

function editStudent(index) {
    let students = JSON.parse(localStorage.getItem("students"));
    let newName = prompt("Enter new name", students[index].name);
    let newAge = prompt("Enter new age", students[index].age);
    let newGrade = prompt("Enter new grade", students[index].grade);

    students[index] = { name: newName, age: newAge, grade: newGrade };
    localStorage.setItem("students", JSON.stringify(students));
    loadStudents();
}


// SEARCH STUDENT

function searchStudent() {
    let value = document.getElementById("searchBox").value.toLowerCase();
    let rows = document.querySelectorAll("tbody tr");

    rows.forEach(r => {
        let name = r.children[0].innerText.toLowerCase();
        r.style.display = name.includes(value) ? "" : "none";
    });
}


// REPORT PREVIEW & DOWNLOAD

function previewReport() {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let box = document.getElementById("reportPreview");

    let html = "<h2>Student Report</h2><ul>";

    students.forEach(s => {
        html += `<li>${s.name} - Age: ${s.age} - Grade: ${s.grade}</li>`;
    });

    html += "</ul>";

    box.innerHTML = html;
    box.style.display = "block";
}

function downloadReport() {
    let students = JSON.parse(localStorage.getItem("students")) || [];

    let content = "Student Report\n\n";
    students.forEach(s => {
        content += `${s.name} | Age: ${s.age} | Grade: ${s.grade}\n`;
    });

    let blob = new Blob([content], { type: "text/plain" });
    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Student_Report.txt";
    link.click();
}