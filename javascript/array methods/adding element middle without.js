let array = [1,2,3,4,5,6,7];


  array.splice(1,0,89);
  
  console.log(array)



  //adding element in middle of array without replacing any element

  let arr = [1,2,3,4,5,6,7];
let index = 2
let elements = [89,99]
 
 
 for(let i=0;i<2;i++){
     arr.splice(index+i,0,elements[i])
 }
  console.log(arr)

  