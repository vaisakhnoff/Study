let arr = ["vaisakh","sidharth","shyam","vivek"];


// let result = arr.reverse()



function reverseInPlace(arr){
    let stack = [];

    for (let v of arr) {
        stack.push(v);
    }

    for (let i = 0; i < arr.length; i++) {
        arr[i] = stack.pop();
    }

    return arr;
}

console.log(reverseInPlace(arr));

