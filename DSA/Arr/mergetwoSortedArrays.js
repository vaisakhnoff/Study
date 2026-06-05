let arr1 = [1,2,3,4,5,6];

let arr2  = [7,8,9,10,11];

function merge(arr1,arr2){
    let result = arr1.concat(arr2);

    return result
}

console.log(merge(arr1,arr2));


//using loop

function merges(arr1,arr2){
    let merged = [];
    for(let i=0 ;i<arr1.length ; i++){
        merged.push(arr1[i]);

    }

    for(let j=0;j<arr2.length; j++){
        merged.push(arr2[j])
    }

    return merged;


}

console.log(merges(arr1,arr2));
