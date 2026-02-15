// const path = require('path');
// console.log('normalization : ' + path.normalize('/test/test1//2slashes/1slash/tab/..'));
// console.log('joint path :' + path.join('/test', 'test1', '2slashes/1slash', 'tab', '..'));
// console.log('resolve:' + path.resolve('main.js'));
// console.log('ext name: ' + path.extname('main.js'));

var os = require("os");

console.log("Temp Directory:", os.tmpdir());
console.log("Hostname:", os.hostname());
console.log("Platform:", os.platform());
console.log("CPU Architecture:", os.arch());
console.log("Total Memory:", os.totalmem());
console.log("Free Memory:", os.freemem());
console.log("System Uptime:", os.uptime());
console.log("End Of Line:", os.EOL);

