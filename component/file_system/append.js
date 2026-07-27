const fs = require('fs');
const fileName = 'append.txt';

const initialContent = 'Hello, This line is initial content.\n';
if (!fs.existsSync(fileName)){

fs.writeFileSync(fileName,initialContent);
    
    console.log(`file'${fileName}'created with initial content!`);

fs.appendFile(fileName,'\n appened text at: '+new Date().toLocaleString(),(err)=>{
    if (err) {
        console.error('Error appending text:', err);
        return;
    }
    console.log('text append successfully!');
    fs.readFile(fileName,'utf8',(err,data)=>{
        if(err){
            console.error('Error reading file:',err);
            return;
        }
        console.log('\n updated file content:\n',data);

    })
});
}


