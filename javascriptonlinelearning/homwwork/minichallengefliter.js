let students = [
    { name: "Krithika", mark: 90 },
    { name: "Rahul", mark: 60 },
    { name: "Priya", mark: 80 }
];

let newstudent1 = students.filter(student =>student.mark>=75);
console.log(newstudent1);
