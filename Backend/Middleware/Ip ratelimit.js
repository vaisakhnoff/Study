const express = require('express');
const app = express();

let requests = {};

app.use((req, res, next) => {
    const ip = req.ip;
    const currentTime = Date.now();

    if (!requests[ip]) {
        requests[ip] = [];
    }

    requests[ip] = requests[ip].filter(time => currentTime - time < 60000);

    console.log("Requests count:", requests[ip].length); // 👈 add this

    if (requests[ip].length >= 6) {
        console.log("Blocked 🚫"); // 👈 add this
        return res.status(429).send("Too many requests");
    }

    requests[ip].push(currentTime);

    next();
});

app.get("/",(req,res)=>{
            console.log("Route hit");   // 👈 add this

    res.send("Hi all")
})

app.listen(3001,()=>{

    console.log("Server running");
    
})

