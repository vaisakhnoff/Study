let array = [10,6,8,4,4,9,7,9 ];

//using filter

let resut = array.filter((value,index)=>{
return array.indexOf(value)==index
})
console.log(resut);


// using set
let ser = [... new Set(array)]

console.log(ser);

//using loop
let unique = []

for(let vaue of array){
    if(!unique.includes(vaue)){
        unique.push(vaue)
    }
}
console.log(unique);


// from same arr

 for(let i = 0; i< arr.length; i++ ){
   for(let j=i+1 ; i< arr.length ; j++){
      if(arr[i]==arr[j]){
         arr.splice(j,1);
         j--
      }
   };
 }

 console.log(arr);
 