//find missing element from unsorted array

let arr =[1,2,3,4,5,6,8];

function missing(arr){
    let expected = arr.length + 1;

    let res = (expected*(expected+1))/2;

    let total = arr.reduce((acc,curr)=> acc+curr);

    let result = res-total;

    return result;
};

console.log(missing(arr));
