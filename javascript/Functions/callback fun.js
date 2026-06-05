function greet(name,callback){
    console.log(name);
    callback();
}

function wish(){
    console.log(",GOOD MORNING");
    
}
greet("VAISAKH",wish);


//add using callback 

function cal (callback,a,b){
    return callback(a,b);
    
}

let add = (a,b) => a+b

console.log(cal(add,3,7))