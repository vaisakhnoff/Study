let arr = [ [ 0, 1, 2 ], [ 3, 4, 5 ], [ 6, 7, 8 ] ];
let target = 5


function find(arr,target){
for(let i =0 ;i< arr.length;i++){
       for(let j =0 ;j< arr[i].length;j++){

              if(arr[i][j] === target){
                     return [i,j]
              }
       }

       
   }
   return [-1,-1]
}
   
console.log(find(arr,target));

