const fs = require('fs');
const {Transform} = require('stream');
const path = require('path')
const upper = new Transform({
    transform(chunk,enc,cb){
        cb(null,chunk.toString().toUpperCase())
    }
})

const filePath =path.join(__dirname,"input.txt")

fs.createReadStream(filePath).pipe(upper).pipe(fs.createWriteStream("output.txt"))