const fs = require("fs");
const { Transform } = require("stream")
// simple transform
const upper = new Transform({
  transform(chunk, enc, cb) {
    cb(null, chunk.toString().toUpperCase());
  }
});
fs.createReadStream(filePath)
  .pipe(upper)
  .pipe(fs.createWriteStream("output.txt"));