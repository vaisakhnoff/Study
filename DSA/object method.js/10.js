

const value = Object.values(obj)

value.sort()
console.log(value);


let res = value.filter((val)=>val%2==0);
console.log(res);
