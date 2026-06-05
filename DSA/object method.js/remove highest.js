//Remove highest value from this object 


const obj = { a: 10, b: 21, c: 31, d: 41 } 



//const value = Object.keys(obj).reduce((acc,curr)=>obj[acc]>obj[curr] ? acc:curr );


//delete obj.d

//console.log(obj);


// remove lastproperty;

const key = Object.keys(obj);

delete obj[key[key.length-1]]

console.log(obj);
