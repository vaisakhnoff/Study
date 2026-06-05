//remove multiples of 3

let arr =[1,2,3,4,5,6,7,89,3];

function  remove(arr){
 arr = arr.filter((value)=> value%3!=0);
   return arr
}

console.log(remove(arr));
