function chunkArray(arr, size) {
  let result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

let arr = [1, 2, 3, 4, 5, 6, 7];
let chunks = chunkArray(arr, 2);

console.log(chunks); // [[1,2],[3,4],[5,6],[7]]
