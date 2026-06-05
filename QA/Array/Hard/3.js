//Find for each user the longest continuous streak where difference ≤ 5 minutes

 let  times = [
  { user: "A", time: "10:00" },
  { user: "A", time: "10:04" },
  { user: "A", time: "10:10" },
  { user: "B", time: "09:00" },
  { user: "B", time: "09:03" }
]



function find(times){

    let result =  times.reduce((acc,curr)=>{
      
        let {user,time}  = curr

        if(!acc[user]){
          acc[user] = {maxstreak:0,time:[]}
        }
         
        return acc
    },{})
}
// {
//   A: {
//     maxStreak: 2,
//     streakTimes: ["10:00", "10:04"]
//   },
//   B: {
//     maxStreak: 2,
//     streakTimes: ["09:00", "09:03"]
//   }
// }
