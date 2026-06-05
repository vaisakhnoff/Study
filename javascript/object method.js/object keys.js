

//object lower age

// const persons = {
//     John: 60,
//     Alice: 80,
//     Bob: 25,
//     Emma: 40
//   };
  
//   const key = Object.keys(persons)
  
//   for(let i=0;i<key.length;i++){
//       if(persons[key[i]]<50){
//           console.log(key[i])
//       }
//   }


const ab = [{ ab: [1, 2, 3, 4, 5, 1] }];

const result = ab[0].ab.reduce((acc, curr) => acc + curr, 0);

console.log(result);
