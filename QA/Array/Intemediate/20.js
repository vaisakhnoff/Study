//make chunks array (chunking)

function chunkArray(arr, size) {
  if (size <= 0) return [];

  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
let arr = [1, 2, 3, 4, 5, 6, 7];

console.log(chunkArray(arr, 2));
console.log(chunkArray(arr, 3));
