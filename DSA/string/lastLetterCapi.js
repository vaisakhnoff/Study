let str = "hello world";

let result  = str.split(' ').map((value)=>    value.slice(0,value.length-1)  + value.charAt(value.length-1).toUpperCase() )

console.log(result)