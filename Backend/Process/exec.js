const { exec } = require("child_process");

exec("ls", (err, stdout, stderr) => {
    if (err) {
        console.log("Error:", err.message);
        return;
    }

    console.log("Output:", stdout);
});