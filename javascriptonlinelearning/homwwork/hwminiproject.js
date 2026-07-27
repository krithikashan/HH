let students = [
    { name: "Krithika", mark: 90 },
    { name: "Rahul", mark: 70 },
    { name: "Priya", mark: 85 },
    { name: "Arun", mark: 60 }
];
students.forEach(student => 
    console.log(student.name));
let student1 = students.map(student =>({ 
    name: student.name,
    mark: student.mark + 5 
}));
   console.log(student1)

   let newstudent=students.filter(student=>student.mark>=80);
    console.log(newstudent);
    let t=students.find(student=>student.mark<70);
    console.log(t);
    students.sort();
    console.log(students);



