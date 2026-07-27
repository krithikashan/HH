let students = [
    { name: "Krithika", mark: 90 },
    { name: "Rahul", mark: 60 },
    { name: "Priya", mark: 80 }
];
let result=students.find(student=>student.mark>75);
console.log(result);
let fruits = ["apple", "banana", "mango"];

console.log(fruits.includes("banana"));
console.log(fruits.includes("orange"));