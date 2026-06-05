

// const fs = require('fs').promises;

const { log } = require('console');

// (async ()=>{
//     try{
//         const data = await fs.readFile('greet.txt','utf-8');
//         console.log(data);
        
//     }
//     catch(error){
//         console.log(error);
        
//     }
// })();



// fs.readFile('greet.txt','utf8').then((data)=>{
//     console.log(data);
    
// }).catch((err)=>{ 
//     console.log(err);
    
// })


const fs = require('fs').promises

async (params) => {
    try{
        const result = await fs.readFile('greet.txt','utf-8');
        console.log(result);
        
    }catch(error){
        log
    }
    
}