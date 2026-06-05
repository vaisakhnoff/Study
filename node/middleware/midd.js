const express = require('express');
const app = express();


app.use((req,res,next)=>{
    if(req.method==='GET'){
        res.status(404).send('no page found')
    }
    else{
next();
    }
})

app.get('/',(req,res)=>{
    res.send("hio all")
})
.listen(3000);

