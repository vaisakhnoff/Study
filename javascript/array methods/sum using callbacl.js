//using callback add sum of array 

let arr =[1,3,4,5,6,7,8,9,90,0];

function add(callback){
    console.log("Result is : ");
    
    callback();
}

 function sum(){
    const result =arr.reduce((acc,curr)=>acc+curr);
    console.log(result);
 }

add(sum)