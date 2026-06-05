const fs = require('fs');

const date = new Date();


fs.writeFile('date2.txt',date.toString(),((data,err)=>{
if(data){
    console.log(data);
    
}
else{
    console.log(err);
    
}
}))
