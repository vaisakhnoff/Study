

let i=10;

const clear = setInterval(()=>{
    console.log(i);
    i--
    
},1000)

setTimeout(() => {
    clearInterval(clear)
}, 12000)




  i =10;

  let interval = setInterval(() => {
    console.log(i);
    i--

    if(i===-1){
        clearInterval(interval)
    }
}, 1000);