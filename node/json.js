//a  ) Parsing JSON: Converting a JSON string into a JavaScript object using JSON.parse().
const jsonString = '{"name": "John", "age": 30}';

const parsedObj = JSON.parse(jsonString);

console.log(parsedObj.name);  // Output: John

//b ) Stringifying JavaScript Objects: Converting a JavaScript object into a JSON string using JSON.stringify().
const person = { name: "John", age: 30 };
const jsonString = JSON.stringify(person);
console.log(jsonString);  // Output: '{"name":"John","age":30}'
