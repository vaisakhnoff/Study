//recursively flatten an nested arr

let arr= [1, [2, [3, 4], 5], 6]

 function flatten(arr){
let result =[]

   for (let value of arr){
if(Array.isArray(value)){
    const flatInner = flatten(value);
    result.push(...flatInner)
}else{
    result.push(value)
}
   }
   return result

}

console.log(flatten(arr))


//or

// for  result.push(...flatInner)


// manually push each value
    //   for (let val of flatInner) {
    //     result.push(val);
    // }