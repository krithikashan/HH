import http from "http";
let username = "kk";
let count = 0;
const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write(`<h1>hello,${username}</h1>`);
    res.write(`<p>counter:${count}</p>`);
    res.end();

});
setInterval(() => {
    count++;
    console.log("backend count:", count);
}, 1000);
server.listen(3000, () => {
    console.log("server running at http://localhost:3000");
});

