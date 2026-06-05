const express = require('express');
const app = express();

app.use((req,res,next,err)=>{
    if(err){
        console.log("error");
        
    }
    else{
next();
    }
})


app.get('/',(req,res)=>{
    res.send("hio all")
})
.listen(3005,()=>{
    console.log("running");
    
});

