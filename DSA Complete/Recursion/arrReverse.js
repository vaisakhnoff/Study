let  arr = [1,2,3,4,5,6,7,8];

function arrrev(arr,start=0,end=arr.length-1){
    if(start>= end ) return arr;

    [arr[start], arr[end]] = [arr[end], arr[start]];


    return  arrrev(arr,start + 1,end - 1);

};


arrrev(arr); // Reverse in place
console.log(arr); // Output: [8,7,6,5,4,3,2,1]

