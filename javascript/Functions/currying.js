// function add(a){
// return function(b){
//     return a+b;
// }
// }

// const add2 = add(5);

// console.log(add2(7));



function add(a){
    return function (b){
        return a+b 
    }
}

const add2 = add(5);

console.log(add2(5));


