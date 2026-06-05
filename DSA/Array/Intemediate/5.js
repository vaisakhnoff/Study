// //find third largest using reduce

 let arr = [1,2,3,4,5,6];

// let result = arr.reduce((acc,curr)=>{
        
//       let {largest,second,third} = acc;


//          if(curr > largest){
//             third = second
//             second =largest;
//             largest = curr
//          }
//          if(curr > second && curr !=largest){
//             third = second
//             second =curr
//          }
//          if(curr > third && curr!=second && curr!=largest){
            
//             third = curr
//          }
//            return { largest, second, third };

// },{ largest : -Infinity , second :-Infinity ,third :-Infinity })

// console.log(result);






function third(arr){
let result2 = arr.reduce((acc,curr)=>{

  if(acc.length==0 || curr > acc[0]){
    acc.unshift(curr)
  }

  else if(acc.length <2 || curr > acc[1]){
    acc.splice(1,0,curr);
  }

  else if(acc.length <3 || curr > acc[2]){
    acc.splice(2,0,curr)
  }
  
return acc.splice(0,3)
},[])

return result2[2]
}

console.log(third(arr))