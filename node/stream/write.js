const fs = require("fs");

const writeStream = fs.createWriteStream("output.txt");

writeStream.write("Hello Vaisakh\n");
writeStream.write("This is a write stream example\n");

writeStream.end(); // very important