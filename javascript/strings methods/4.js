let a=['a','b','c','e','i','d','u']
let vowels= ['a','e','i','o','u'] 

let count =0;

for(let i=0;i<a.length;i++){
    if(a.includes(vowels[i])){
        count++
    }
}
console.log(count);
