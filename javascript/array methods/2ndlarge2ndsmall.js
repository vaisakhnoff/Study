
let arr2 = [1,2,3,4,5,6];


function op(arr){
    let largest = -Infinity
    let secondl = 0;
    let secondsm =0
    let smallest = Infinity
    
    for(let i = 0 ; i< arr.length;i++){
        if(arr[i]>largest){
             secondl  = largest ;
             largest = arr[i];
        }
       
        else if(arr[i] > secondl && arr[i] !== largest){
            secondl =arr[i];
          
        }
        
         if(arr[i] < smallest){
            secondsm = smallest ;
            smallest= arr[i]
        }
        else if ( arr[i] < secondsm  && arr[i] !== smallest){
            secondsm= arr[i]
          
        }
    };
    
    return {secondsm,secondl}
}


console.log(op(arr2))
// console.log(secondsm);
// console.log(secondl)
  