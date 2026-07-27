const http=require('http');
const url=require('url');
const server=http.createServer((req,res)=>{
    const parsedUrl=url.parse(req.url,true);
    console.log("query params:",parsedUrl.query);
    res.writeHead(200,{"Content-Type":"Application/json"});
    res.end(JSON.stringify({message:"data received",query:parsedUrl.query}));
});
server.listen(3000,()=>
console.log("server running at http://localhost:3000"));