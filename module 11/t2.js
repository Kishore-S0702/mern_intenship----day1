const students = new Map();

students.set(101, "Arun");
students.set(102, "Priya");
students.set(103, "Kumar");

console.log(students.get(101));
console.log(students.has(102));
console.log(students.size);

for (const [rollNo, name] of students) {
    console.log(rollNo, name);
}