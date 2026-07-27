let username="kk";
let age=25;
function greetUser(name){
    console.log("Hello,"+name+"!");
}
const fruits=["Apple","Mango","Banana"];
const person={
    name:"kk",
    profession:"Frontend Developer"
};
console.log("username",username)
console.log("Age",age);
greetUser(username);
console.log("fruits:",fruits);
console.log("person:",person);
function counter(){
    let count=0;
    let intervel=setInterval(() =>{
        count++;
        console.log("count:",count);
        if (count===3)clearInterval(intervel);


    }, 1000);
}
counter();
console.log("Directory:",__dirname);
console.log("files",__filename);