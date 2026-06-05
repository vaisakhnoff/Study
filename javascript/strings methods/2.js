const str = "how are you";

const result = str
  .split(' ') // Split the string into words, not characters
  .map((word) => word.toUpperCase() ) // Capitalize each word
  .join(' '); // Join the words back into a string

console.log(result); // Output: "How Are You"
