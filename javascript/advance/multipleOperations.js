let arr = [1,2,3,4,5,6,7];


 function operations(arr){
     
     let sum = arr.reduce((acc,curr)=> acc+ curr);
     
     let max = arr.reduce((acc,curr)=> acc > curr ? acc : curr);
     
     let i = 0;
     let j =arr.length -1;
     
     while( i < j ){
         let temp = 0;
         
          temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;
          
          i++;
          j--
     }
     
     return [sum,max,arr]
 }
 
let [sum, max, reversed] = operations(arr);

console.log("Sum:", sum);
console.log("Max:", max);
console.log("Reversed Array:", reversed);
