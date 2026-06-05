// Binarysearch 


let arr = [1,2,3,4,5,6,7];


function Binarysearch(arr,value){
    
    let left = 0;
    let right = arr.length-1;
   

    while(left < right){

         let middle = Math.floor((left+right)/2);

        if(value ===arr[middle]){
            return middle;
        }
        if(value < arr[middle]){
            right = middle-1
        }
        else{
            left = middle+1
        }
    };
    return -1
}


console.log(Binarysearch(arr,3))