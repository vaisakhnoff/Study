//Earliest & latest times per user

let arr = [{user:"A", time:"10:00"}, {user:"A","time":"12:00"}]

function find(arr){
    result = arr.reduce((acc,curr)=>{
      let {user,time} = curr;

      if(!acc[user]){
        acc[user] = {first : time ,last :time};
      }else{
    if(time < acc[user].first) acc[user].first = time
      if(time > acc[user].last) acc[user].last = time
      }

  

      return acc
    },{})
    
    return result
}

console.log(find(arr));


/////////////////////////

function earliestLatest(logs) {
  const result = {};

  for (let { user, time } of logs) {
    if (!result[user]) {
      result[user] = { first: time, last: time };
    } else {
      if (time < result[user].first) result[user].first = time;
      if (time > result[user].last) result[user].last = time;
    }
  }

  return result;
}

// Example
const logs = [
  { user: "A", time: "10:00" },
  { user: "A", time: "12:00" }
];

console.log(earliestLatest(logs));
