Array.prototype.myMap = function(callback){

    let result = [];

    for(let i =0 ;i< this.length ;i++){

        result.push(callback(this[i],i,this));
    }
    return result
}

let arr = [1,2,3,4,5];

let output = arr.myMap((x)=>x*2);

console.log(output);


Array.prototype.myFilter = function(callback) {

    let result = [];

    for(let i =0 ;i< this.length;i++){
        if(callback(this[i],i,this)){
            result.push(this[i]);
        }
    }

    return result
}


let arrs = [1,2,3,4];

let outputs = arr.myFilter(x => x%2==0);

console.log(outputs);



Array.prototype.myReduce = function (callback,initialValue){
    
    let accumulator = initialValue;
    let startIndex = 0;

    if(accumulator  ===undefined){
        accumulator = this[0];
        startIndex =1
    }

    for(let i = startIndex;i< this.length;i++){
        accumulator = callback(accumulator,this[i],i,this)
    }

    return accumulator
}


let sum = arr.myReduce((acc, curr) => acc + curr, 0);

console.log(sum); // 10