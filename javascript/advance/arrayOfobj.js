// Given an array of objects: 
const purchases = [ 
{ user: "A", amount: 200 }, 
{ user: "B", amount: 150 }, 
{ user: "A", amount: 100 }, 
{ user: "B", amount: 50 } 
]; 
// Find the average amount spent by each user. (Use reduce).



let res = purchases.reduce((acc,purchase)=>{
    const {user,amount} = purchase;

    if(!acc[user]){
        acc[user] = {total : 0 , count : 0};
    }

    acc[user].total +=amount;
    acc[user].count+=1

    return acc
},{})

// console.log(res);


let result = {};
for(let value in res){
 result[value] = res[value].total / res[value].count;
}



let result = {};


console.log(result);
