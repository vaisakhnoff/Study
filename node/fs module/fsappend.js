const fs = require('fs');


fs.appendFile('greet.txt',"hey  uu all",(err)=>{
    if(err){
        console.log(err);
        
    }
console.log("data appended");

    
})