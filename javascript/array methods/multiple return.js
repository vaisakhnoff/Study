let arr = [1,2,3,4,5];

let start = 0;

let end = arr.length-1;

function operations(arr){
    let sum = arr.reduce((acc,curr)=>acc+curr);
    let length = arr.length;
    
    let average = sum / length;
    
    
    return {sum,average}
}


let {sum,average}  = operations(arr);

console.log(sum);
console.log(average)