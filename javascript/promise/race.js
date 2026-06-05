// const promise1 = new Promise((resolve)=>{
//     setTimeout(() => {
//         resolve("task 1")
        
//     }, 1000);
// })

// const promise2 = new Promise((reject)=>{
//     setTimeout(() => {
//        reject("task 2");
        
//     }, 100);
// })

// Promise.race([promise1,promise2]).then((result)=>{
//     console.log(result);
    
// })


const promise1 = new Promise((resolve)=>{
    setTimeout(()=>{
        resolve("Task 1")
    },1000)
})

const promise2 = new Promise((reject)=>{
    setTimeout(()=>{
reject("task 2")
    },2000)
});

Promise.race([promise1,promise2]).then((result)=>{
    console.log(result);
    
}).catch((error)=>{
    console.log(error);
    
})