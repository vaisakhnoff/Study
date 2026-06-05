const express = require('express');
const app = express();

const fs = require("fs");

app.get("/read", (req, res) => {
    fs.readFile("data.txt", "utf8", (err, data) => {
        if (err) return res.send("Error reading file");
        res.send(data);
    });
});

app.get("/write", (req, res) => {
    const time = new Date().toString();

    fs.writeFile("data.txt", time, (err) => {
        if (err) return res.send("Error writing file");
        res.send("File written successfully");
    });
});


app.get("/check", (req, res) => {
    fs.access("data.txt", fs.constants.F_OK, (err) => {
        if (err) {
            return res.send("File does NOT exist");
        }
        res.send("File exists");
    });
});

app.get("/delete", (req, res) => {
    fs.unlink("data.txt", (err) => {
        if (err) return res.send("Error deleting file");
        res.send("File deleted successfully");
    });
});