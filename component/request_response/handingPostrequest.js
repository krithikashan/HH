const http=require('http');
const server=http.createServer((req,res)=>{
    console.log("Request1 Method:",req.method);
    if(req.method==='POST'){
        let body='';
        req.on('data',chunk=>{
            body+=chunk;
        });
        req.on('end',()=>{
            console.log("POST data:",body);
            res.writeHead(200,{"Content-Type":"text/plain"});
            res.end("post request received!");

        });
    }else{
        res.writeHead(200,{"Content-Type":"text/plain"});
        res.end("send a post request to see data!");
        console.log("request Method:",req.method);
    }
});
server.listen(3000,()=>console.log("server running at http://localhost:3000"));