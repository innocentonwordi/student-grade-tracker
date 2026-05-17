// Data Structure - Array to store students
let students = [];
let nextId = 1;

// Get elements from HTML
const studentName = document.getElementById('studentName');
const studentGrade = document.getElementById('studentGrade');
const addBtn = document.getElementById('addBtn');
const studentList = document.getElementById('studentList');
const averageGrade = document.getElementById('averageGrade');

// Function to add student
function addStudent() {
    // Get values from inputs
    const name = studentName.value.trim();
    const grade = Number(studentGrade.value);

    // Validation
    if (name === '') {
        alert('Please enter a student name!');
        return;
    }
    if (grade < 0 || grade > 100 || isNaN(grade)) {
        alert('Please enter a valid grade between 0 and 100!');
        return;
    }

    // Create student object
    const student = {
        id: nextId,
        name: name,
        grade: grade
    };

    // Add to array
    students.push(student);
    nextId++;

    // Clear inputs
    studentName.value = '';
    studentGrade.value = '';

    // Update display
    displayStudents();
    calculateAverage();
}

// Function to display students
function displayStudents() {
    studentList.innerHTML = '';

    students.forEach(function(student) {
        // Check if above average for bonus
        const avg = calculateAverage();
        const isAboveAverage = student.grade > avg;

        const row = document.createElement('tr');
        if (isAboveAverage) {
            row.classList.add('above-average');
        }

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td>
                <button class="delete-btn" 
                onclick="deleteStudent(${student.id})">
                Delete
                </button>
            </td>
        `;

        studentList.appendChild(row);
    });
}

// Function to calculate average
function calculateAverage() {
    if (students.length === 0) {
        averageGrade.textContent = '0';
        return 0;
    }

    const total = students.reduce(function(sum, student) {
        return sum + student.grade;
    }, 0);

    const avg = Math.round(total / students.length);
    averageGrade.textContent = avg;
    return avg;
}

// Function to delete student
function deleteStudent(id) {
    students = students.filter(function(student) {
        return student.id !== id;
    });

    displayStudents();
    calculateAverage();
}

// Event listener for Add button
addBtn.addEventListener('click', addStudent);

// Save to localStorage (Bonus)
function saveToLocalStorage() {
    localStorage.setItem('students', JSON.stringify(students));
}

// Load from localStorage (Bonus)
function loadFromLocalStorage() {
    const saved = localStorage.getItem('students');
    if (saved) {
        students = JSON.parse(saved);
        displayStudents();
        calculateAverage();
    }
}

// Load when page opens
loadFromLocalStorage();