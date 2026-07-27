let employees = [
    { name: "Asha", salary: 30000 },
    { name: "Ravi", salary: 45000 },
    { name: "Kiran", salary: 25000 }
];
let newemployee=employees.filter(employee=>employee.salary>30000)
    
console.log(newemployee);
let newemployee1=employees.find(employee=>employee.salary<30000)
console.log(newemployee1);
