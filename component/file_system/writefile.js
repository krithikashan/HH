const fs = require('fs');
const fileName = 'write.txt';
const contents = 'Hello node.js! This is written using writefile.\n';
const additionalContent = 'This line is appended to the file.\n';
fs.writeFile(fileName, contents, 'utf8', (err) => {
    if (err) {
        console.error('Async write Error:', err);
        return;
    }
    console.log(`Async:'${fileName}'has been added successful!`);

fs.appendFile(fileName, additionalContent, 'utf8', (err) => {
    if (err) {
        console.log('Async Append Error:', err);
        return;
    }
    console.log(`Async:Additional content appended successfully!`);
});
});

//sychronous file writing(Blocking)
try {
    fs.writeFileSync(fileName, contents, 'utf8');
    console.log(`sync:'${fileName}'has been written successfully!`);

    fs.appendFileSync(fileName, additionalContent, 'utf8');
    console.log(`sync:Additional content append successfully!`);
}
catch (err) {
    console.error('sync write/append error:', err);
}

