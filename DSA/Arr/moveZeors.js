 let arr = [1,2,3,0,9,0,5,0,4,2];


//  function zeroes(arr){

//     for(let i=0;i<arr.length;i++){
    
//         if(arr[i]==0){
//             arr.splice(i,1);
//             arr.push(0)
//         }
    
       
//      }
// return arr
//  }

//  console.log(zeroes(arr));
 

let n = arr.length;

let j = n-1;

for(let i = n-1;i >=0 ;i--){

    if(arr[i] !== 0){
         arr[j] = arr[i]
         j--
    }
}

for(let i =0 ;i<=j ;i++){
    arr[i] =0
}

console.log(arr);
