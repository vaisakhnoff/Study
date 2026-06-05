let arr = [1, 2, 3, 2, 4, 2, 5];
let valueToRemove = 2;

let k = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== valueToRemove) {
        arr[k] = arr[i];
        k++;
    }
}

arr.length = k;

console.log(arr);