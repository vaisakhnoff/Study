const str = "How Are You";
const rev = str.split('').reverse().join('');
console.log(rev)


//elements.
let arr = [1, 2, 3, 4, 5];
arr.splice(2, 2, "a", "b"); // Starts at index 2, removes 2 elements, adds "a" and "b"
console.log(arr); // Output: [1, 2, "a", "b", 5]
