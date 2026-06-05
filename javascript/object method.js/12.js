const ab = {
    a: [2, 3, 4, 5, 6, 4], 
    pl: 45
};


const value = Object.values(ab);


const result = value[0].reduce((acc, curr)=> acc + curr, 0) + value[1];

const totalCount = value[0].length + 1;


const final = result / totalCount;

console.log("Average:", final);





// const arr = [...ab.a,...ab.pl];

// const sum = arr.reduce((acc,curr)=>acc+curr);

// const result = sum/arr.length  

const b = { 
            af:{fp:3}, 
             pl:323
               };

const values = (obj)=> Object.values(obj).reduce((acc,curr)=>acc+(typeof curr === 'object' ? values(curr):curr),0);

console.log(values(b));

()