const fs = require('fs');

fs.writeFile('geet.txt','hi all',(err)=>{
    if(err){
        console.log(err);
        
    }
    console.log("file created");
    
}) 