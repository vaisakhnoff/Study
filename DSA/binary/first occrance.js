

let arr = [1,2,3,4,4,5,6,7,8,];
let target = 4


function binary(arr,target){

let start = 0 ;
let end = arr.length-1
let result =0
 
  while(start <=end){

       let mid = Math.floor((start+end)/2);

       if(arr[mid] == target){
               result =   mid
               end = mid-1
              //start = middle+1 for lasst occurencce
             

       }
       else if(target < arr[mid]){
              end = mid-1
       }else{
              start = mid+1
       }

  }
         return result

}

console.log(binary(arr,target));

  