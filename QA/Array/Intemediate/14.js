////recursively flatten an nested arr and remove duplicate values 

let arr= [1,3, [2, [3,3, 4], 5], 3,6]

function removeDuplicatesNested(arr, seen = new Set()) {
  for (const item of arr) {
    if (Array.isArray(item)) {
      removeDuplicatesNested(item, seen);
    } else {
      seen.add(item);
    }
  }
  return Array.from(seen);
}
