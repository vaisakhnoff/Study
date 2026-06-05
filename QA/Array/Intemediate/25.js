//Convert [1,2,0,[3,7]] → 2,4,0,6,14 using only array methods (mapping + flattening)

let arr = [1,2,0,[3,7]] 

function task(arr){

    let result = []
    for(let value of arr){

    
    if(Array.isArray(value)){
        const values = task(value);
        result.push(...values)
    }else{
        result.push(value*2)
    }
}
return result
}

console.log(task(arr))

///

function task2(arr) {
  return arr.map(v => Array.isArray(v) ? task2(v) : v * 2).flat(Infinity);
}



console.log(task2(arr))