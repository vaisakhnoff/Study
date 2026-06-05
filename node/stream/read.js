const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "input.txt");

const readStream = fs.createReadStream(filePath, "utf-8");

// Create write stream


readStream.on("data", (chunk) => {
    console.log("Chunk received:", chunk);
});

readStream.on("end", () => {
    console.log("Reading finished");
});