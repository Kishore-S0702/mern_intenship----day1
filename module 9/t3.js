const students = [
    { name: "Arun", marks: 75 },
    { name: "Bala", marks: 45 },
    { name: "Kishore", marks: 85 },
    { name: "Divya", marks: 55 },
    { name: "Priya", marks: 90 }
];

const passedStudents = students.filter(student => student.marks > 60);

passedStudents.forEach(student => {
    console.log(student.name);
});