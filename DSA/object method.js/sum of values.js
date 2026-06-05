
const obj = { a: 10, b: 20 };

const values = Object.values(obj);

const result= values.reduce((acc,curr)=>acc+curr);
console.log(result);


//check object empty 

const obj2 = {};

const key = Object.keys(obj2);

if(key.length==0){
    console.log("object empty");
    
}
else{
    console.log("object not empty");
    
}