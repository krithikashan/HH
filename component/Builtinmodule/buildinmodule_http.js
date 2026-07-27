const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello Node.js server!");
});
server.listen(5000, () => console.log("server running at http://localhost:5000"));