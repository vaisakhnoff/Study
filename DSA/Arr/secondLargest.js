let arr = [1,2,3,4,5,6,7,8,9];

function largest(arr){
    let second  = -Infinity;
    let first = -Infinity;

    for(let i= 0 ; i< arr.length ; i++){
        if(arr[i]>first){
            second = first;
            first= arr[i];

        }

        if(arr[i] > second &&  arr[i] !== first){
        second = arr[i];
        }

    
    }
    return  second
}

console.log(largest(arr));
