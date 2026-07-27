let students = [
    { name: "Krithika", mark: 90 },
    { name: "Rahul", mark: 60 },
    { name: "Priya", mark: 80 }
];
let newstudent=students.map(student=>({
    name:student.name,
    mark:student.mark+5
})
    
);
console.log(newstudent);