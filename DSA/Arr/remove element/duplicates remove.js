let arr = [1,2,3,4,3,2,5,6,8];

let seen = {};
let k =0 ;
for(let i =0 ;i< arr.length;i++){

    if(!seen[arr[i]]){

       seen[arr[i]] =true;
       arr[k] = arr[i];
       k++
    }
}

arr.length = k;

console.log(arr);
