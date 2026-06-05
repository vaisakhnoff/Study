//intersecion of arrays of sorted


let arr= [1,2,3,4,5,6,7];

let arr2 = [,1,3,4,5,6,7];


function intersecion(a,b){
    let result =[];
let i =0 ;
let j=0;
    
      while(i< a.length && j< b.length){
        if(a[i] ===b[j]){
            result.push(a[i]);
            i++;
            j++
        }else if(a[i] < b[j]){
            i++
        }else{
            j++
        }
      }
      return result
};

console.log(intersecion(arr,arr2));




let arr3= [1,2,3,4,5,6,7];

let arr4 = [4,2,25,7,8,43,2,1];

function intersection2(a, b) {
  let result = [];

  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      if (a[i] === b[j]) {
        result.push(a[i]);
      }
    }
  }

  return result;
}
console.log(intersecion(arr3,arr4));