const express = require('express');

const app = express();

// function middle(req,res,next){
// console.log(`${req.method} ${req.url}`);
// next()
// }

// app.use(middle);


// app.get('/',((req,res)=>{
//     res.send("hi all")
// }))

// app.listen(3500,(()=>{
//     console.log("server is running");
    
// }))



app.use((req,res,next)=>{
    console.log(`${req.url} ${req.method}`);
    next();

    
})

app.get('/',(req,res)=>{
    console.log("server running");
    
});

app.listen(3000,()=>{
    console.log("hhnjnj");
    
})