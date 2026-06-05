let arr = [1,2,3,4,5,6,7,8];

//Add in front 

arr.unshift(50);

console.log(arr);

//Add in back

arr.push(100);
console.log(arr);


//Add in middle
arr.splice(3,0,200);

console.log(arr);


//Add multiple in middle using for loop 

let index = 3

let elements = [1,56,98];



for(let i=0;i<3;i++){
arr.splice(index+i,0,elements[i])
}

console.log(arr);

// --------------------

let values = [4,4,4]
function insertAt(arr,index,values){
 
     for(let i =0  ; i<values.length;i++ ){
        arr.splice(index+i,0,values[i])
     };
     return arr
}

console.log(insertAt(arr,3,values));

