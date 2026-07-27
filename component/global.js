console.log("hello,node.js");
console.log("filename:", __filename);
console.log("Directory name:", __dirname);
setTimeout(() => {
    console.log("This runs after 2 seconds");
}, 2000);
let count = 0;
let intervel = setInterval(() => {
    count++;
    console.log("Hello");
    if (count === 5) clearInterval(intervel);
}, 5000);