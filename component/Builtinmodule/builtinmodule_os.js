const os=require('os');
console.log("os Platform",os.platform());
console.log("os version:",os.version());
console.log("CPU Architecture",os.arch());
console.log("Total memory",os.totalmem());
console.log("Free Memory:",os.freemem());
console.log("Home Directory:",os.homedir());