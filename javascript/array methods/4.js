//largest element
let arr =[1,3,4,5,6,7,8,9,90,0];

let result = arr.reduce((acc,curr)=>acc > curr ? acc : curr)
console.log(result);


