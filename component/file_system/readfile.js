const fs = require('fs');
const fileName = 'read.txt';

const defaultContent = 'Hello node.js! This is a sample textfile.\n';
if (!fs.existsSync(fileName)){
fs.writeFileSync(fileName, defaultContent);
    
        console.log(`file'${fileName}'created with defaultcontent.`);
        
    }
    fs.readFile(fileName,'utf8',(err,data)=>{
        if (err){
            console.log('Async error reading file:',err);
            return;

        }
        console.log('async file content:\n',data);
    });
    



//sychronous file writing(Blocking)
try {
    const data=fs.readFileSync(fileName,'utf8');
    console.log(`sync:file content:\n,${data}`);
}
catch (err) {
    console.error('sync error readingfile:',err);
}

