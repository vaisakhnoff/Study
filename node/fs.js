const fs = require('fs');

const data = "hi all";

fs.writeFile('name.txt',data,(err)=>{
    if(err){
        console.log("err");
        return;
    }
console.log("success");

    
})

fs.readFile('name.txt','utf-8',(err,data)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log(data);
    
})