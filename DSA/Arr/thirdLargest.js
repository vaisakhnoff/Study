let arr = [1,2,3,4,5,6,7,8,9];

function find(arr){
    let first = -Infinity
    let second = -Infinity
    let third = -Infinity


    for(let i =0 ; i< arr.length; i++){
        if(arr[i]>first){
            third = second;
            second = first;
            first = arr[i];


        }

        else if(arr[i]>second && arr[i]!==first){
            third = second;
            second = arr[i];
        }

        else if(arr[i]>third && arr[i]!==second && arr[i]!==first){
        
            third = arr[i];
        }
    }
    return third    
}

console.log(find(arr));
