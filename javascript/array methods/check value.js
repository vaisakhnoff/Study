

let arr = [1,6,2,3,4,7,6];

function check(arr,value){
   for(let i=0; i< arr.length ; i++){
      if(arr[i]==value){
         return true;
         break;
      }

   }
   return false
}

console.log(check(arr,6));
