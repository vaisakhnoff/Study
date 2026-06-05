//Given an array of objects like:
//  Write a function that returns an array of names of users older than 21.

 const users = [ { name: "A", age: 20 }, { name: "B", age: 25 }, { name: "C", age: 30 } ];
// function getNamesOver21(users) {
//   return users
//     .filter(user => user.age > 21)
//     .map(user => user.name);
// }



  var result = [];
  
for(let i =0 ;i < users.length ; i++){
  
    if(users[i].age  >  20){
        result.push(users[i].name)
    }
}

console.log(result)