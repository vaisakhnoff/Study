//find highest odd number
 let arr = [1,2,3,4,5,6,,8,9];


 let result = arr.filter((value)=> value%2==0).reduce((acc,curr)=> acc > curr ? acc : curr);

 console.log(result)