// add element in middle without replacing (splice vs slicing) and with replacing


let arr = [1,2,4,5];

arr.splice(2,0,3);

console.log(arr)


let arr2 = [1,2,4,5];

arr2.splice(2,1,3);

console.log(arr2);


let arr3 =[1,2,3,6,7];

let values = [4,5];

for(let i =0 ;i< values.length;i++){
    let v = 0
    arr3.splice(3+i,0,values[v]);
    v++
}

console.log(arr3);
