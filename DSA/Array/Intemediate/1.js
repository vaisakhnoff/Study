//second largest element

let arr = [1,2,3,4,5];

function second(arr){
    let largest = -Infinity;
    let secondlar = -Infinity;

    for(let value of arr){
        if(value > largest){
             secondlar = largest;
             largest = value
        }
        if(value > secondlar && value != largest){
            secondlar = value
        }
    };
    return secondlar;
}

console.log(second(arr));
