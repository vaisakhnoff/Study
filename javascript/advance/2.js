//Print Hi with a gap of 1 second for 5 seconds


let i =1 ;

let interval = setInterval(()=>{
    console.log("hi");
    i++

    if(i >5){
    clearInterval(interval)
}

},1000)

//--------------------------------------------

let time = setInterval(()=>{
    console.log("Hi");
    
},1000)

setTimeout(()=>{
    clearInterval(time)
},6000)


