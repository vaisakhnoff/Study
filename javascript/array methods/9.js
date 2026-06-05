let arr = [1,2,3,4,5,6,9,1,2,3,45,9,99];


// give sum of numbers can  multiply  by 3


let result = arr.filter((value)=>value%3==0).reduce((acc,curr)=>acc+curr);

console.log(result);