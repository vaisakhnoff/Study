// const express = require('express');

// const app = express();

// app.get('/',((req,res)=>{
//     res.send("hi all")
// }))


// .listen(3400,()=>{
//     console.log("server running");
    
// })






const { log } = require('console');
const express = require('express');

const app = express();

app.get('/',(req,res)=>{
    res.send("hi all")
})

.listen(3000,()=>{
    console.log("server running");
    
})



const http = require('http');

http.createServer((req,res)=>{
    res.write("hia ll ;");
    res.end();

}).listen(3000,()=>{
    console.log("hiall ");
    
})