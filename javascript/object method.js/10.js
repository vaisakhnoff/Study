let obj ={
    a : 1,
    b:2,
    c:3,
    d:2,
    e:1,
    f:8,
    f1:12,
    c:0
}

const value = Object.values(obj)

value.sort()
console.log(value);


let res = value.filter((val)=>val%2==0);
console.log(res);
