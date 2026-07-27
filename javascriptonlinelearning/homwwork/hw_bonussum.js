let employees = [
    { name: "Asha", salary: 30000 },
    { name: "Ravi", salary: 45000 },
    { name: "Kiran", salary: 25000 }
];
let newemployee=employees.map(employee=>
(
    {name:employee.name,
        salary:employee.salary+5000
    })
);
console.log(newemployee);
