//starts only with 's' (string filter)

let arr = ["Vaisakh","Sidharth","Shyam","Vivek"];
 

let result = arr.filter((value)=> value.startsWith("S"));
let resul2 = arr.filter((value)=> value.includes("S"));

console.log(result);
