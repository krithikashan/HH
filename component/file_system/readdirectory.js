//import filesystem module
const fs=require('fs');
const path='./';
//currect directory (you can change to any folder path)
//asynchronous way(non-blocking)
fs.readdir(path,(err,files)=>{
    if (err){
        console.log('error reading directory:',err);
        return;
    }
    console.log('async Directory Content:');
    files.forEach(file =>{
        console.log(file);
    });
});
//synchronous way(blocking)
try{
    const files=fs.readdirSync(path);
    console.log('\nsync directory contents:');
    files.forEach(file=>{
        console.log(file)
    });
}catch (err){
    console.error('Error reading directory:',err);
}