// Student object
const student = {
  name: "Rahul",
  department: "Computer Science",
  marks: [85, 90, 78, 88, 92]
};

// 1. Object Destructuring
const { name, department, marks } = student;

// 2. Array Destructuring (first three subject marks)
const [m1, m2, m3] = marks;

// Calculate total and average
const total = marks.reduce((sum, mark) => sum + mark, 0);
const average = total / marks.length;

// Display results
document.getElementById("studentName").textContent = name;
document.getElementById("studentDept").textContent = department;
document.getElementById("totalMarks").textContent = total;
document.getElementById("averageMarks").textContent = average.toFixed(2);