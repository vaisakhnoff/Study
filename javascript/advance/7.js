 
 //add by arrow function
const add = (...numbers) => numbers.reduce((acc,curr)=>acc+curr);

console.log((add(1,2,3,4,5,6,7,8,9,0)));
