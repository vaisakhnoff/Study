// remove the middle element 

const arr =[1,2,3,4,5];

// for(let i=0;i<arr.length;i++){
//   if(i==arr.length/2-.5){
//     arr.splice(i,1)
//   }

// }

// console.log(arr);

// or 

let middle = Math.floor(arr.length/2);

 arr.splice(middle,1);

 console.log(arr);
 