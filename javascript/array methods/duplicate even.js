

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 6, 2, 4];

// Filter unique even numbers
const uniqueEvenNumbers = [...new Set(arr.filter(num => num % 2 === 0))];

console.log(uniqueEvenNumbers); // Output: [2, 4, 6, 8]


function unique(arr){
    let unique = []
    for(let i =0 ; i< arr.length; i++){
        if(arr[i] %2 == 0 &&   !unique.includes(arr[i])){
            unique.push(arr[i]);
        }
    };
    return unique
}

console.log(unique(arr));
