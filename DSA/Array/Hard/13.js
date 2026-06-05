// Find customers who ordered both A and B (set intersection)

// You are given an array of customer orders.
// Each customer has a list of purchased items.


const orders = [
  { name: "John", items: ["mobile", "electronics", "charger"] },
  { name: "Akhil", items: ["mobile"] },
  { name: "Meera", items: ["electronics", "laptop", "mobile"] },
  { name: "Ravi", items: ["furniture", "kitchen"] },
  { name: "Sneha", items: ["mobile", "tv", "electronics"] }
];


const needed = ["mobile", "electronics"];


function find(arr){

  let result = arr
  .filter(value => value.items.includes("mobile") && value.items.includes("electronics"))
  .map(value => value.name);
  

  return result
}
console.log(find(orders,needed))

////

function findBoth(arr,need){
      return need.every((value)=>arr.items.includes(value) )
}

const result = orders.filter((value)=> findBoth(value,needed)).map((value)=> value.name);

console.log(result);


///

let result3 = orders.reduce((acc,curr)=>{
       let {name ,items} = curr;

          if(needed.every((value)=>items.includes(value))){
            acc.push(name)
          }

          return acc
},[])

console.log(result3)
