

// //fibnoacci sequence 
// function fibonacci(n) { 
//     if (n <= 0) return [];
//     if (n === 1) return [0];

//     let result = [0, 1];
//     for (let i = 2; i < n; i++) {
//         result[i] = result[i - 1] + result[i - 2];
//     }
//     return result;
// }

// console.log(fibonacci(34));


//fibonacci number

function fibonacci(n) {
    if (n <= 0) return 0;
    if (n === 1) return 1;

    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

console.log(fibonacci(10));