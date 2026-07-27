const http=require("http");
const server=http.createServer((req,res)=>{

    console.log("request url:",req.url);//client request path
    console.log("request Method:",req.method);//GET or post
    //set response header
    res.writeHead(200, {"Content-type":"text/plain"});
    //send response
    res.write("hello,kk! This is a response from node.js server.");
    res.end();
});
server.listen(3000,()=>{

    console.log("server running at http://localhost:3000/Home");

});