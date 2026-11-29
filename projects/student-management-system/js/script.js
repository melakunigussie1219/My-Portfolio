let students = [
    {
        id: 1,
        name: "Abebe",
        age: 20,
        gender: "Male",
        department: "Computer Science"
    },

    {
        id: 2,
        name: "Sara",
        age: 21,
        gender: "Female",
        department: "Information Technology"
    },

    {
        id: 3,
        name: "Kebede",
        age: 22,
        gender: "Male",
        department: "Software Engineering"
    }
];

const savedStudents = localStorage.getItem("students");

if (savedStudents) {
    students = JSON.parse(savedStudents);
}


const studentForm = document.getElementById("studentForm");
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("studentName").value;

    const age =
        Number(document.getElementById("studentAge").value);
        if (age < 1 || age > 100) {
    alert("Please enter a valid age between 1 and 100.");
    return;
}
const duplicateStudent = students.find(function(student) {
    return (
        student.name.toLowerCase() === name.toLowerCase() &&
        student.id !== editingStudentId
    );
});

if (duplicateStudent) {
    alert("A student with this name already exists.");
    return;
}

    const gender =
        document.getElementById("studentGender").value;

    const department =
        document.getElementById("studentDepartment").value;

     


    // EDIT MODE
    if (editingStudentId !== null) {

        const student = students.find(function(student) {
            return student.id === editingStudentId;
        });

        student.name = name;
        student.age = age;
        student.gender = gender;
        student.department = department;

        editingStudentId = null;

        formMessage.textContent =
            "Student updated successfully!";

    }

    // ADD MODE
    else {

        const student = {

            id: Date.now(),

            name: name,

            age: age,

            gender: gender,

            department: department

        };

        students.push(student);
        formMessage.textContent =
    "Student added successfully!";
    }


    displayStudents();
    updateStatistics();
    saveStudents();

    studentForm.reset();

    studentFormSection.style.display = "none";
    submitStudentBtn.textContent = "Add Student";

});
let editingStudentId = null;

const tableBody = document.getElementById("studentTableBody");
const searchResultCount =
    document.getElementById("searchResultCount");
const cancelBtn =
    document.getElementById("cancelBtn");    
 const formMessage =
    document.getElementById("formMessage");      
// const addStudentBtn = document.getElementById("addStudentBtn"); const studentFormSection = document.getElementById("studentFormSection"); const studentForm = document.getElementById("studentForm");
function displayStudents(studentList = students) {
    tableBody.innerHTML = ""

    if(studentList.length === 0) {
        tableBody.innerHTML = `
        <tr>
        <td colspan="5">No students found.</td>
        <tr>
        `;
        return;
    }
    studentList.forEach(function(student) {
        const row = document.createElement("tr");

        row.innerHTML = 
        `
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.gender}</td>
        <td>${student.department}</td>

          <td>

               <button class="edit-btn" onclick="editStudent(${student.id})">Edit</button>
                <button class="delete-btn" onclick="confirmDelete(${student.id})">Delete</button>
                
            </td>
        `;
        tableBody.appendChild(row);
});

}

const submitStudentBtn = document.getElementById("submitStudentBtn");
const addStudentBtn = document.getElementById("addStudentBtn");
const studentFormSection = document.getElementById("studentFormSection");

addStudentBtn.addEventListener("click", function() {
    
    if(studentFormSection.style.display === "block") {
        studentFormSection.style.display = "none"
    } else {
        studentFormSection.style.display = "block"
        formMessage.textContent = "";
    }
})

displayStudents()

function confirmDelete(id) {
    const answer = confirm("Are you sure want to delete this student?");
    if(answer) {
        deleteStudent();
    }
}

function deleteStudent(id) {
    students = students.filter(function(student) {
        return student.id !== id;
    });

    displayStudents();
    updateStatistics();
    saveStudents();
}

function editStudent(id) {

    const student = students.find(function(student) {
        return student.id === id;
    });

    editingStudentId = id;
   

    submitStudentBtn.textContent = "Update Student"

    studentFormSection.style.display = "block";

    document.getElementById("studentName").value =
        student.name;

    document.getElementById("studentAge").value =
        student.age;

    document.getElementById("studentGender").value =
        student.gender;

    document.getElementById("studentDepartment").value =
        student.department;
}


const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    const searchText = searchInput.value.toLowerCase();
    const filterStudents = students.filter(function(student) {
       return (
         student.name.toLowerCase().includes(searchText) ||
        student.department.toLowerCase().includes(searchText)
       );
    });

     searchResultCount.textContent =
        `${filterStudents.length} student(s) found`;
    displayStudents(filterStudents);
});


const totalStudents = document.getElementById("totalStudents");
const maleStudents = document.getElementById("maleStudents");
const femaleStudents = document.getElementById("femaleStudents");

function updateStatistics() {
    totalStudents.textContent = students.length;

    const males = students.filter(function(student) {
        return student.gender === "Male";
    });

    const females = students.filter(function(student) {
        return student.gender === "Female";
    });

    maleStudents.textContent = males.length;
    femaleStudents.textContent = females.length;
}

displayStudents();
updateStatistics();


function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    }else{
        localStorage.setItem("theme", "light");
    }
});

const savedTheme = localStorage.getItem("theme");
if(savedTheme === "dark") {
   document.body.classList.add("dark-mode");
}

cancelBtn.addEventListener("click", function() {
    studentForm.reset();
     
    formMessage.textContent = "";

    editingStudentId = null;

    submitStudentBtn.textContent = "Add Student";

    studentFormSection.style.display = "none";
});