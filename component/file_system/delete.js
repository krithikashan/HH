const fs =require('fs');
const fileName='check.txt';
//step1:create file first(only if it does not exist)
if(!fs.existsSync(fileName)){
    fs.writeFileSync(fileName,'This file will be deleted.');
    console.log(`file '${fileName}'created for deleting test`);

}
//step2:Asynchronous delete(non-blocking)
fs.unlink(fileName,(err)=>{
    if (err){
        console.error('Error deleting file:',err);
        return;
    }
    console.log('Async:file deleted successful!');
}
);
//step3:synchronous delete(blocking)-safer inside try/catch
try{
    //recreate file again to demonstrate sync delete
    fs.writeFileSync(fileName,'This file will be deleted again(sync).');
    fs.unlinkSync(fileName);
    console.log('sync:file deleted successfully');
}catch(err){
    console.error('sync error deleting file:',err);
}