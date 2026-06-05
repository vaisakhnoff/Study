
const fs = require("fs");
const path = require('path')

const filePath = path.join(__dirname,"input.txt")

const readStream = fs.createReadStream(filePath,'utf8');


const writeStream = fs.createWriteStream("output.txt");

readStream.pipe(writeStream);