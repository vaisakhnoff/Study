

let arr = [1,2,3,4,5,6,7,8,9];


function binarySearch(arr,value){

    let left = 0;
    let right = arr.length-1;

    while(left<=right){
        

        let mid = Math.floor((left+right)/2);

        if(arr[mid]==value){
            return mid;
        };

        if(value > arr[mid]){
         
            left = mid+1
        }
        if(value < arr[mid]){
            right = mid -1
        };
        
    }
    return -1
}

console.log(binarySearch(arr,3));
    