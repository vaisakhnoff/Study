const express = require('express');

const app = express();

app.get('/',(req,res)=>{
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    res.send(`${a} ${b}`)
})
.listen(3500,()=>{
    console.log("hbhd");
    
})