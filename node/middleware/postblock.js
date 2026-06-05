const express = require('express')
const app = express();
const path = require('path');


function block(req,res,next) {
    if(req.method=='POST'){
        return res.status(403).json({message:"Post method not allowed"})
    }
    next()
}

app.use(block);

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,"form.html"))
})

app.post('/verify',(req,res)=>{
    res.send("PROCESS NOT COMPLETD")
})


app.listen(3000,()=>{
    console.log("server running");
    
})