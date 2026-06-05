

const str = "how are you";

const result = str.split(' ').map((value)=>value.charAt(0).toUpperCase()+value.slice(1)).join(' ');

console.log(result);




// const result = str.split(' ').map((value)=>value.charAt[0].toUpperCase()+value.slice(1)).join(' ')