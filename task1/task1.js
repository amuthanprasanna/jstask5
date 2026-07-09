// Employee data
const employees = [
  { name: "Arjun", salary: 45000 },
  { name: "Meera", salary: 60000 },
  { name: "Ravi", salary: 75000 },
  { name: "Priya", salary: 120000 },
  { name: "Kiran", salary: 95000 }
];

// 1. Display all employee names using map()
const allEmployeesList = document.getElementById("allEmployees");
employees.map(emp => {
  const li = document.createElement("li");
  li.textContent = emp.name;
  allEmployeesList.appendChild(li);
});

// 2. Show employees with salary > ₹50,000 using filter()
const highSalaryList = document.getElementById("highSalaryEmployees");
employees.filter(emp => emp.salary > 50000).forEach(emp => {
  const li = document.createElement("li");
  li.textContent = `${emp.name} - ₹${emp.salary}`;
  highSalaryList.appendChild(li);
});

// 3. Find the first employee with salary > ₹1,00,000 using find()
const firstHighEarner = employees.find(emp => emp.salary > 100000);
document.getElementById("firstHighEarner").textContent =
  firstHighEarner ? `${firstHighEarner.name} - ₹${firstHighEarner.salary}` : "None";

// 4. Calculate total salary expense using reduce()
const totalExpense = employees.reduce((sum, emp) => sum + emp.salary, 0);
document.getElementById("totalExpense").textContent = `₹${totalExpense}`;