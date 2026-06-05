//rotate array (k-rotate)


let arr = [1,2,4,5,6,7];


function rotate(arr,value){

   for(let i =0 ;i<value;i++){
    let remove = arr.pop();
    arr.unshift(remove);
   };
   return arr
};

console.log(rotate(arr,2))