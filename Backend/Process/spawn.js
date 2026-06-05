const { spawn } = require("child_process");

const process = spawn("ls");

process.stdout.on("data", (data) => {
    console.log("Output:", data.toString());
});

process.stderr.on("data", (err) => {
    console.log("Error:", err.toString());
});