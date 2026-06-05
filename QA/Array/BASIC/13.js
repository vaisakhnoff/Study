//arr of string values to uppercase


let arr = ["vaisakh","sidharth","shyam","vivek"];

 arr= arr.map((value)=> value.charAt(0).toUpperCase() + value.slice(1));

console.log(arr);

//or

arr.forEach((value, index) => {
  arr[index] = value.charAt(0).toUpperCase() + value.slice(1);
});

console.log(arr);
