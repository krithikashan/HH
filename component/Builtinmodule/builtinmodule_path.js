const path=require('path');
const filepath='/users/ajay/docs/file.txt';
console.log("Directory",path.dirname(filepath));
console.log("filename",path.basename(filepath));
console.log("extension:",path.extname(filepath));
console.log("join",path.join('/users','kk','docs','newfile.txt',));
console.log("resolve:",path.resolve('docs','file.txt'));