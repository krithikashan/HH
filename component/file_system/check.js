//check file concept in node.js
const fs=require('fs');
const fileName='check.txt';
const defaultContent="hello,This file was created automatically because it did not exist";
//step1:check if file exists
if(fs.existsSync(fileName)){
    console.log(`File'${fileName}'already exists`);
    //step2:read file content(sync way)
    try{
        const data=fs.readFileSync(fileName,'utf8');
        console.log('file content:\n',data);
    }
    catch (err){
        console.log('error reading file:',err);
    }
    
}
else{
    console.log(`file'${fileName}'does not exist.creating it now...`);

//step3:create file with default Content
try{
    fs.writeFileSync(fileName,defaultContent);
    console.log(`file'${fileName}'created succesfully!`);
}catch (err){
    console.error('Error creating file:',err);
    
}}