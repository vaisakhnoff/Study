//Given an array of users {name, age, active},
//  return names of the top 3 oldest users who are active.

 let arr = [
  { name: "A", age: 34, active: true },
  { name: "B", age: 21, active: false },
  { name: "C", age: 50, active: true },
  { name: "D", age: 29, active: true }
]


function results(arr){

  let result = arr.filter((user)=> user.active).sort((a,b)=>b.age - a.age).slice(0,3).map((user)=>user.name);

  return result
}

/////////////////////////////////

function results2(arr){
    let result =[];

    arr.sort((a,b)=>b.age - a.age);

    for(let i =0 ;i< arr.length;i++){
        if(arr[i].active){
            result.push(arr[i].name)
                // if(result.length === 3) break;  early exit for performance
        }
    }

    return result.slice(0,3)
    // return result
}

console.log(results2(arr));
