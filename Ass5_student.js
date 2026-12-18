const students = [
{
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
},
{
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
},
{
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
},
{
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
},
{
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
},
{
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true
}
];
//1
console.log(students)
//2
console.log("Student's name,email and course:");

const studentdetails = students.map(student =>({
    name:student.name,
    email:student.email,
    course:student.course
}));

console.log(studentdetails)
//3
console.log("Students from course MERN Stack are:")
const mernStudents = students.filter(students =>
    students.course == "MERN Stack"
);

console.log(mernStudents)

//4
console.log("Students having more than 75 marks are:")
const studentMarks = students.filter(students =>
    students.marks >= 75
);

console.log(studentMarks)

//5
console.log("Student whose ID is 3:")
const studentID = students.find(students =>
    students.id === 3
);

console.log(studentID)

//6
console.log("Sorted Students:")
const sortStudent = [...students].sort((a,b) => 
b.marks-a.marks);

console.log(sortStudent)

//7
console.log(" Student Names in Uppercase:");

const upperNames = students.map(student =>
    student.name.toUpperCase()
);

console.log(upperNames);