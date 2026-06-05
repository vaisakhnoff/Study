// const fs = require('fs');


// fs.readFile('geet.txt','utf8',(data,err)=>{
//     if(err){
//         console.log(err);
//         return;
        
//     }
//     console.log(data);
    
// })




const fs = require('fs');


fs.readFile('geet.txt','utf8',(data,err)=>{
    if(err){
        console.log(err);
        
    }else{
console.log(data);

    }
})