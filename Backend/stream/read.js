const { log } = require("console");
const fs = require("fs");
const path = require('path')

const filePath = path.join(__dirname,"input.txt")

const readStream = fs.createReadStream(filePath,'utf8');

readStream.on('data',(chunk)=>{
    console.log(chunk);
    
});


