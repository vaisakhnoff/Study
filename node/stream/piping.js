const fs = require("fs");
const path = require('path')

const filePath = path.join(__dirname,'input2.txt')
const readStream = fs.createReadStream(filePath);
const writeStream = fs.createWriteStream("output2.txt");

// piping
readStream.pipe(writeStream);

console.log("Data is being piped...");