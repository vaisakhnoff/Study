let arr = [1, 2, 3, 4, 5];

function rotate(arr, num) {
    for (let i = 0; i < num; i++) {
        let value = arr.shift(); // removes from front
        arr.push(value);         // adds to end
    }
    return arr;
}

console.log(rotate(arr, 2)); // Output: [3, 4, 5, 1, 2]


function rotateRight(arr, num) {
    for (let i = 0; i < num; i++) {
        let value = arr.pop();     // removes from end
        arr.unshift(value);        // adds to front
    }
    return arr;
}

console.log(rotateRight([1, 2, 3, 4, 5], 2)); // Output: [4, 5, 1, 2, 3]
