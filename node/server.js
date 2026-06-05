const { log } = require('console');
const fs = require('fs');

const date =new Date()

fs.writeFile('date3.txt',date.toString(),(data,err)=>{
    if(err){
        console.log(err);
        
    }else{
        console.log("file created");
        
    }
})