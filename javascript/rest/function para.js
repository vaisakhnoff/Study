function add(...nums){
   return  nums.reduce((acc,curr)=>acc+curr);
};

const result = add(1,2,3,4,56);

console.log(result);


