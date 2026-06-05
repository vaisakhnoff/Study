


//In your original code:

// javascript
// function flatten(arr){
//     let res = [];
//     for(let value of arr){
//         if(Array.isArray(value)){
//             flatten(value); // ← result is ignored!
//         } else {
//             res.push(value);
//         }
//     }
// }
// You're calling flatten(value) when value is an array.

// That call creates its own res, fills it, and then... nothing happens. You don’t capture or merge that result.

// So the outer res never gets those inner values.



function flatten(arr){
    let res = [];
    for(let value of arr){
        if(Array.isArray(value)){
            res = res.concat(flatten(value)); // ← result is ignored!
        } else {
            res.push(value);
        }
    }
    return res 
}


let arr = [[1,3,4,6],[3,4,6,0],[0],6,2,55,7,77];
console.log(flatten(arr));

