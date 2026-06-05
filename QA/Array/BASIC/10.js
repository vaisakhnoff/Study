//square even numbers (map/filter)

let arr = [1,2,3,4,5,6,7];

let result = arr.filter((value)=> value%2==0).map((value)=> value*value);
console.log(result)