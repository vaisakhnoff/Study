const arr = [2,4,6];

function filter(arr){
const sum = arr.filter((value)=>value%2==0).reduce((acc,curr)=>acc+curr);
const result = sum/arr.length
return result
}

console.log(filter(arr));


//remo