//Implement a function that takes any number of arguments, divides them into two halves, 
// and returns an array containing these two halves.

function half(...arr){
   
 let first = arr.splice(0,arr.length/2);
 let second = arr.splice(arr.length/2);

 return [first,second]
}

console.log(half(1,2,3,4,5,6,7,8,8));
