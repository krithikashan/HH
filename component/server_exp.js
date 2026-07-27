import express from 'express';
const app = express()
const port = 5000;
let username = "kk";
let age = 25;
let fruits = ["apple", "banana", "mango"];
app.get("/", (req, res) => {
    res.send(`
        <h1>Hello,${username}!</h1>
        <p>Age:${age}</p>
        <p>Fruits:${fruits.join(",")}</p>`);
});
app.listen(port, () => {
    console.log(`server running at http://localhost:${port}`);

});