//recursive function to find sum of even numbers in an array

let arr = [1,2,3,4,5,6,7,8,9];

function recursion(arr,index=0){

    if(index == arr.length) return 0

    let value = arr[index];

    let add = value %2==0 ? value : 0;

    return add+recursion(arr,index+1)
};

console.log(recursion(arr))