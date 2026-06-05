const fs = require('fs');

fs.unlink('greet.txt',(err)=>{
    if(err){
        console.log(err);
        
    }
    console.log("file deleted");
    
})