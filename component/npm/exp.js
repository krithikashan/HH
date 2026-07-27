const express =require('express')
const app=express();
app.get('/',(req,res)=>{
    
res.send("<h1>hello,kk! welcome to express server</h1>");
});
app.listen(3000,()=>
console.log("server running at http://localhost:3000"));