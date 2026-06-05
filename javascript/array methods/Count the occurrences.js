let array = [1,2,6,3,4,5,5,7];
let specific=5;
let count =0;
for(let num of array){
    if(specific==num){
        count++
    }
}
console.log(count);


//
let a = [1, 1, 2, 2, 3, 3, 3, 4, 5, 6]
let b = a.reduce((acc, curr) => {
     acc[curr] = (acc[curr] || 0) + 1
      return acc; }, 
      {}) 
      console.log(b); 
      