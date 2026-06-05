// Count how many times each tag appears across all products and return an object where:

// keys = tag names

// values = number of occurrences
// {
//   red: 3,
//   big: 2,
//   small: 1,
//   heavy: 1
// }


let arr =[
  { product: "A", tags: ["red", "big"] },
  { product: "B", tags: ["red", "small"] },
  { product: "C", tags: ["big", "heavy", "red"] }
]

let result = arr.reduce((acc,curr)=>{
      let {product,tags} = curr;

         for(let value of tags){
              acc[value] = (acc[value] || 0)+1;
         };

         return acc
},{})

console.log(result)

////////

function countTags(products) {
  let result = {};

  for (let item of products) {
    for (let tag of item.tags) {
      if (!result[tag]) {
        result[tag] = 1;
      } else {
        result[tag]++;
      }
    }
  }

  return result;
}
