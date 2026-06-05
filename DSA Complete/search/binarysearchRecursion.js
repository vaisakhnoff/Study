
let arr = [1,2,3,4,5,6,7,8];

function recursion(arr,target,start=0,end=arr.length-1){

if(start > end) return -1;


let mid = Math.floor((start+end)/2);

if(target === arr[mid]) return  mid;

if(target < arr[mid])  return recursion(arr,target,start,end=mid-1);

else  return recursion(arr,target,start=mid+1 , end, target)
  


};

console.log(recursion(arr,4));
