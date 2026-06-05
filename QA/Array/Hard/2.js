// Given purchase logs, return:

// - `total`
// - `count`
// - `avg`

// grouped by each user.

let arr = [
 {user: 'A', amount: 200},
 {user: 'B', amount: 100},
 {user: 'A', amount: 300}
]

let result = arr.reduce((acc,user)=>{
     if (!acc[user.user]) {
    acc[user.user] = 0; // initialize
  }
     acc[user.user] +=user.amount

     return acc
},{});

console.log(result);

//////////////////////


function find(arr){
     let result = arr.reduce((acc,curr )=>{
                let {user,amount} =curr

                if(!acc[user]){
                    acc[user] ={total :0 , count :0 , avg :0}
                };

                acc[user].total+=amount;
                acc[user].count++
                acc[user].avg = acc[user].total/ acc[user].count

                return acc
     },{})

     return result
}

console.log(find(arr));
