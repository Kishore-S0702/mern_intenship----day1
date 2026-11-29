const employees = [
    { name: "Arun", dept: "IT" },
    { name: "Priya", dept: "HR" },
    { name: "Kumar", dept: "IT" },
    { name: "Divya", dept: "HR" },
    { name: "Ravi", dept: "Sales" }
];

const grouped = {};

for (let employee of employees) {
    const department = employee.dept;

    if (!grouped[department]) {
        grouped[department] = [];
    }

    grouped[department].push(employee.name);
}

console.log(grouped);