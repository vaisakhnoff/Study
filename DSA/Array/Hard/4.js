//Given array of positive integers, 
// find the maximum length window where sum ≤ K.

let arr = [1,2,4,2,4,1,5];

function find(arr,k){

let left =0 ;

let sum =0;
maxLength =0 

for(let right =0 ;right < arr.length;right++){
    sum+=arr[right];

    while(sum > k){
        sum-=arr[left];
        left++
    }
     maxLength = Math.max(maxLength,right-left+1)
}
return maxLength
}

console.log(find(arr,14));
