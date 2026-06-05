const fs = require('fs');

fs.mkdir('newrtfol',(err)=>{
    if(err){
        console.log(err);
        
    }
    console.log("folder created");
    
})