const arr = [1,2,[3,4]];

const sliced = arr.slice();

sliced[0]= 99;
sliced[2][0]=89;

console.log(sliced);
console.log(arr);


