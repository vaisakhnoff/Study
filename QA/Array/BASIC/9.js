//sum using callback (pass callback to aggregator)

let arr = [1,2,3,4,5,6,7,8,9,10];


function sum(arr,callback){
    let total =0;

    for(let value of arr){
        total+=callback(value)
    };
    return total
};

let result = sum(arr,(value)=> value);

console.log(result);

// /-------------;

const result2 = sum(arr, (num) => num * num);
console.log(result2); // 

//------------

const result3 = sum(arr, (num) => (num % 2 === 0 ? num : 0));
console.log(result3); // 

