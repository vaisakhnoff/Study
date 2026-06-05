function linearSearchBasic(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1; 
}

const arr1 = [5, 2, 9, 1, 7, 6];
console.log(linearSearchBasic(arr1, 9)); 
console.log(linearSearchBasic(arr1, 3)); 