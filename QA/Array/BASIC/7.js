//average of numbers

let arr = [1,2,3,4,5,6];

function average(arr){
    let total = arr.reduce((acc,curr)=> acc+curr);

    let result = total/arr.length;

    return result
};

console.log(average(arr))