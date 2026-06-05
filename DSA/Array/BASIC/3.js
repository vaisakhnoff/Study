//reverse array. (also do in-place)


// function reverse(arr){

//     let i=0;
//     let j= arr.length-1;

//     while(i<j){
//         [arr[i],arr[j]] = [arr[j],arr[i]];
//         i++;
//         j--
//     };
//     return arr
// }
let arr =[1,2,3,4,5]
// console.log(reverse(arr));


let i =0 ;
let j =arr.length-1

let temp =0

while(i<j){
    temp = arr[j];
    arr[j] = arr[i];
    arr[i] = temp;
    i++;
    j--
};

console.log(arr);
