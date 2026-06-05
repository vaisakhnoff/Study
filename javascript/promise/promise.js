// const myPromise = new Promise((resolve,reject)=>{
//     const success=false;
//     if(success){
//         resolve("task completed");
//     }
//     else{
//         reject("task failed");
//     }
// });

// myPromise.then((result)=>{
// console.log(result);

// }).catch((Error)=>{
//     console.log(Error);
    
    
// });


const promise = new Promise((resolve,reject)=>{
    const success = false;

    if(success){
        resolve("Task completed");
    }else{
        reject("Task rejected")
    }

})

promise.then((result)=>{
    console.log(result);
    
}).catch((error)=>{
    console.log(error);
    
})