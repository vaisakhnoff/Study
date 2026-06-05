const { log } = require('console');
const fs = require('fs')
const path = require('path');

const filePath = path.join(__dirname,"input.txt")
function readFile(callback){

    fs.readFile("input.txt",'utf8',(err,data)=>{
        if(err) return callback(err);
        callback(null,data)
    })
}

readFile((err,data)=>{
    if(err){
        console.log(err);
        
    }else{
        console.log(data);
        
    }
})